# Firestore rules draft: quick enquiry (/quote)

Status: **draft, not deployed.** The site owner deploys rules after testing them in the Rules Playground.
Firebase project `surgicheck-dbs` is shared with the DBS intake (DbsForm), so these blocks are
**added** to the deployed rules; the existing `cases` rules stay as they are.

## Why a separate collection

- `cases` accepts only `specialty == 'dbs'` and is readable by all DBS staff (`clinicId == 'dbs'`).
  OHT enquiries must not be stored there.
- `enquiries` is create-only from the browser. Nobody can read, update or delete through the client SDK;
  OHT reads enquiries in the Firebase console (or a future admin tool using the Admin SDK).
- The document ID is the case ref, and the rule checks `id == caseRef`. Because update is denied,
  a second write to an existing ID fails, so a ref cannot be overwritten.

## What the client sends (app/components/QuickEnquiry.tsx)

`setDoc(doc(db, 'enquiries', caseRef), payload)` with exactly these keys:

| Key | Type / value |
|---|---|
| status | `'new'` |
| caseRef | string, 6 chars from `ABCDEFGHJKLMNPQRSTUVWXYZ23456789` (app/lib/caseRef.ts) |
| sourceChannel | `'quick-enquiry'` |
| procedure | slug string, < 80 chars (app/lib/quoteProcedures.ts) |
| procedureName | string, capped at 119 chars |
| travel | `{ flexible: boolean, from: 'YYYY-MM' \| null, to: 'YYYY-MM' \| null }` |
| companions | integer 0–3 (3 = "3 or more") |
| recordsStatus | `'yes' \| 'not_yet' \| 'not_sure'` |
| contact | `{ fullName (≤150), email (≤200), whatsapp? (≤30, key omitted if empty), country (≤80) }` |
| consentGiven | `true` |
| createdAt | `serverTimestamp()` (equals `request.time` in rules) |

If the first `setDoc` fails with `permission-denied`, the client generates a new ref and retries once.
The client cannot tell an existing ID from an invalid payload (both are denied), so an invalid payload
simply fails twice and the user sees the error message.

Then, best effort, a `mail` doc: `to: 'kemalper@gmail.com'`, subject `Yeni OHT talebi — Ref: <REF>`,
Turkish text under 500 chars with ref, procedure, dates, companions and records status. No name,
email or phone.

## Rules

```
match /enquiries/{id} {
  allow create: if
    id == request.resource.data.caseRef &&
    request.resource.data.keys().hasOnly(['status','caseRef','sourceChannel','procedure','procedureName',
      'travel','companions','recordsStatus','contact','consentGiven','createdAt']) &&
    request.resource.data.status == 'new' &&
    request.resource.data.sourceChannel == 'quick-enquiry' &&
    request.resource.data.consentGiven == true &&
    request.resource.data.createdAt == request.time &&
    request.resource.data.caseRef is string && request.resource.data.caseRef.matches('^[A-Z2-9]{6}$') &&
    request.resource.data.procedure is string && request.resource.data.procedure.size() < 80 &&
    request.resource.data.procedureName is string && request.resource.data.procedureName.size() < 120 &&
    request.resource.data.travel.keys().hasOnly(['flexible','from','to']) &&
    request.resource.data.companions is int && request.resource.data.companions >= 0 && request.resource.data.companions <= 3 &&
    request.resource.data.recordsStatus in ['yes','not_yet','not_sure'] &&
    request.resource.data.contact.keys().hasOnly(['fullName','email','whatsapp','country']) &&
    request.resource.data.contact.keys().hasAll(['fullName','email','country']) &&
    request.resource.data.contact.fullName is string && request.resource.data.contact.fullName.size() < 200 &&
    request.resource.data.contact.email is string && request.resource.data.contact.email.size() < 254;
  allow read, update, delete: if false;
}

match /mail/{mailId} {
  allow create: if
    request.resource.data.keys().hasOnly(['to','message']) &&
    request.resource.data.message.keys().hasOnly(['subject','text']) &&
    request.resource.data.message.text.size() < 500 &&
    (
      (request.resource.data.to in ['<DBS_CLINICIAN_EMAIL>','kemalper@gmail.com'] &&
       request.resource.data.message.subject.matches('^Yeni DBS başvurusu — Ref: [A-Z2-9]{6}$'))
      ||
      (request.resource.data.to == 'kemalper@gmail.com' &&
       request.resource.data.message.subject.matches('^Yeni OHT talebi — Ref: [A-Z2-9]{6}$'))
    );
  allow read, update, delete: if false;
}
```

The first branch of the `mail` rule keeps the DBS notifications working exactly as now.

`<DBS_CLINICIAN_EMAIL>` is a placeholder (this repo is public). When deploying, keep the real DBS
clinician address exactly as it is in the currently deployed `mail` rule; do not paste the placeholder.

## Optional tightening (not in the draft above)

The client already satisfies these, so they can be added without code changes:

- `travel.flexible is bool`; `travel.from` / `travel.to` either `null` or `string` matching `^20[0-9]{2}-(0[1-9]|1[0-2])$`
- `contact.country is string && contact.country.size() < 100`
- `!('whatsapp' in contact) || (contact.whatsapp is string && contact.whatsapp.size() < 40)`
- `contact.email.matches('^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$')`
- `message.text is string`, `message.subject is string`

## Rules Playground tests

Simulate `create` on `/enquiries/ABC234` (unauthenticated) with:

1. Valid payload (all keys above, `caseRef: 'ABC234'`, `companions: 1`, no `whatsapp`) → **allow**
2. Same with `contact.whatsapp: '+44 7700 900000'` → **allow**
3. Path `/enquiries/XYZ789` with `caseRef: 'ABC234'` → **deny** (ID mismatch)
4. Extra key (e.g. `age: 40`) → **deny**
5. `companions: 4` → **deny**
6. `recordsStatus: 'maybe'` → **deny**
7. `get` on `/enquiries/ABC234` → **deny**

`/mail/x` create:

8. `to: 'kemalper@gmail.com'`, subject `Yeni OHT talebi — Ref: ABC234` → **allow**
9. `to: '<DBS_CLINICIAN_EMAIL>'`, subject `Yeni OHT talebi — Ref: ABC234` → **deny**
10. `to: '<DBS_CLINICIAN_EMAIL>'`, subject `Yeni DBS başvurusu — Ref: ABC234` → **allow** (DBS unchanged)

The Playground cannot set `createdAt == request.time` from a literal; test that part with a real
submission from `npm run dev` after deploying.
