# Rules draft: /records-review (enquiries + Storage oht/)

Status: **draft, not deployed.** The owner deploys. Tested in the Firebase emulators (results below).
`<DBS_CLINICIAN_EMAIL>` is a placeholder because this repo is public: keep the real address from the
deployed `mail` rule when publishing.

## What changes against the deployed rules

**Firestore**
- `enquiries`: the deployed quick-enquiry conditions move, unchanged, into `quickEnquiry()`. A new
  `recordsReview()` validates the /records-review payload. Create is allowed if
  `id == caseRef && (quickEnquiry() || recordsReview())`. Read, update and delete stay denied.
- `cases`, its subcollections and `mail`: unchanged. The form reuses the `Yeni OHT talebi — Ref:` subject,
  so the `mail` rule needs no change.

**Storage**
- `patients/{caseId}/documents/`: unchanged (DbsForm uses it).
- New `oht/{ref}/{fileName}`: create only, and only if `enquiries/{ref}` is a records-review
  enquiry created less than 2 hours ago whose `documents` list contains this exact path; under 15 MB;
  PDF, JPEG, PNG, WebP, HEIC or HEIF. **No client reads at all, including DBS staff**: read files in the
  Firebase console or with the Admin SDK.

The Storage rule reads Firestore (`firestore.get`). The first time you publish it, the console asks
to grant the Storage service account access to Firestore: accept, or uploads are denied.

## Client flow (app/records-review/RecordsForm.tsx)

1. `setDoc(enquiries/{caseRef})` with the payload below. On `permission-denied`, retry once with a new ref.
2. Upload each file to the path listed in `documents`, with an explicit content type. A failed file is
   listed on the success screen ("send it on WhatsApp, quoting your reference").
3. Best-effort `mail` doc: subject `Yeni OHT talebi — Ref: <REF>`, text starts `Kaynak: Kayıt incelemesi`,
   with ref, procedure and files uploaded/total. No name, contact details or health data.

Payload keys (all required): `status 'new'`, `caseRef`, `sourceChannel 'records-review'`, `procedure`,
`procedureName`, `timing` (`asap|1-3|3-6|flex|''`), `contact {fullName, email, phone?, country}`,
`age` (int 18–100), `health {mainConcern, heightCm (int|null), weightKg (int|null), conditions (codes),
medicationsAllergies}`, `howHeard`, `consentGiven true`, `documents` (≤10 paths `oht/<REF>/<n>_<name>`),
`createdAt serverTimestamp()`.

## Full Firestore rules (proposed)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function isStaff() {
      return request.auth != null
        && request.auth.token.clinicId == 'dbs'
        && request.auth.token.role in ['surgeon','coordinator','director'];
    }

    match /cases/{caseId} {
      allow create: if
        request.resource.data.keys().hasOnly(['status','specialty','caseRef','sourceChannel','completedBy',
          'patient','diagnosis','medication','cognition','health','expectations','consentGiven','documents','createdAt']) &&
        request.resource.data.keys().hasAll(['patient','specialty','completedBy','createdAt','caseRef']) &&
        request.resource.data.status == 'patient_submitted' &&
        request.resource.data.specialty == 'dbs' &&
        request.resource.data.consentGiven == true &&
        request.resource.data.createdAt == request.time &&
        request.resource.data.caseRef is string && request.resource.data.caseRef.size() == 6 &&
        request.resource.data.patient.keys().hasAll(['fullName','age','country','email']) &&
        request.resource.data.patient.fullName is string && request.resource.data.patient.fullName.size() < 200 &&
        request.resource.data.patient.age is number &&
        request.resource.data.documents is list && request.resource.data.documents.size() <= 10;
      allow read: if isStaff();
      allow update, delete: if false;

      match /revisions/{rid} {
        allow create: if isStaff() && request.resource.data.authorUid == request.auth.uid
                      && request.resource.data.createdAt == request.time;
        allow read: if isStaff();
        allow update, delete: if false;
      }
      match /overrideEvents/{oid} {
        allow create: if isStaff() && request.resource.data.authorUid == request.auth.uid
                      && request.resource.data.createdAt == request.time;
        allow read: if isStaff();
        allow update, delete: if false;
      }
    }

    match /enquiries/{id} {
      // /quote quick enquiry: the deployed block, unchanged.
      function quickEnquiry() {
        return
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
      }

      // /records-review: details and the list of file paths to be uploaded to Storage oht/{ref}/.
      function recordsReview() {
        let d = request.resource.data;
        let keys = ['status','caseRef','sourceChannel','procedure','procedureName','timing','contact',
                    'age','health','howHeard','consentGiven','documents','createdAt'];
        let healthKeys = ['mainConcern','heightCm','weightKg','conditions','medicationsAllergies'];
        return
          d.keys().hasOnly(keys) && d.keys().hasAll(keys) &&
          d.status == 'new' &&
          d.sourceChannel == 'records-review' &&
          d.consentGiven == true &&
          d.createdAt == request.time &&
          d.caseRef is string && d.caseRef.matches('^[A-Z2-9]{6}$') &&
          d.procedure is string && d.procedure.size() < 80 &&
          d.procedureName is string && d.procedureName.size() < 120 &&
          d.timing in ['asap','1-3','3-6','flex',''] &&
          d.contact.keys().hasOnly(['fullName','email','phone','country']) &&
          d.contact.keys().hasAll(['fullName','email','country']) &&
          d.contact.fullName is string && d.contact.fullName.size() > 0 && d.contact.fullName.size() < 200 &&
          d.contact.email is string && d.contact.email.size() < 254 &&
          d.contact.country is string && d.contact.country.size() < 100 &&
          (!('phone' in d.contact) || (d.contact.phone is string && d.contact.phone.size() < 40)) &&
          d.age is int && d.age >= 18 && d.age <= 100 &&
          d.health.keys().hasOnly(healthKeys) && d.health.keys().hasAll(healthKeys) &&
          d.health.mainConcern is string && d.health.mainConcern.size() <= 2000 &&
          (d.health.heightCm == null || (d.health.heightCm is int && d.health.heightCm >= 50 && d.health.heightCm <= 250)) &&
          (d.health.weightKg == null || (d.health.weightKg is int && d.health.weightKg >= 20 && d.health.weightKg <= 350)) &&
          d.health.conditions is list && d.health.conditions.size() >= 1 && d.health.conditions.size() <= 8 &&
          d.health.conditions.hasOnly(['diabetes','heart','bp','anticoag','clot','smoker','surgery','none']) &&
          d.health.medicationsAllergies is string && d.health.medicationsAllergies.size() <= 2000 &&
          d.howHeard is string && d.howHeard.size() <= 200 &&
          d.documents is list && d.documents.size() <= 10;
      }

      allow create: if id == request.resource.data.caseRef && (quickEnquiry() || recordsReview());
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
  }
}
```

## Full Storage rules (proposed)

```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    function isStaff() {
      return request.auth != null
        && request.auth.token.clinicId == 'dbs'
        && request.auth.token.role in ['surgeon','coordinator','director'];
    }
    match /patients/{caseId}/documents/{fileName} {
      allow create: if resource == null
                    && caseId.matches('^[A-Z2-9]{6}$')
                    && request.resource.size < 15 * 1024 * 1024
                    && (request.resource.contentType.matches('image/.*')
                        || request.resource.contentType == 'application/pdf');
      allow read: if isStaff();
      allow update, delete: if false;
    }

    // OHT records-review uploads. Only paths declared in a records-review enquiry created
    // less than 2 hours ago. No client reads (console / Admin SDK only), no staff access.
    match /oht/{ref}/{fileName} {
      function enquiry() {
        return firestore.get(/databases/(default)/documents/enquiries/$(ref)).data;
      }
      allow create: if resource == null
                    && ref.matches('^[A-Z2-9]{6}$')
                    && request.resource.size < 15 * 1024 * 1024
                    && request.resource.contentType.matches('^(application/pdf|image/(jpeg|png|webp|heic|heif))$')
                    && enquiry().sourceChannel == 'records-review'
                    && request.time < enquiry().createdAt + duration.value(2, 'h')
                    && request.resource.name in enquiry().documents;
      allow read, update, delete: if false;
    }
  }
}
```

## Emulator results

Run on 2026-12-02 with `npx firebase-tools@15.37.0 emulators:exec --only firestore,storage --project demo-oht`
(demo project, never the live one), from a temporary folder outside the repo. 27 passed, 0 failed.

| # | Case | Expected | Result |
|---|---|---|---|
| F1 | quick-enquiry valid (regression) | allow | allow |
| F2 | records-review valid | allow | allow |
| F3 | records-review with phone | allow | allow |
| F4 | age 17 | deny | deny |
| F5 | age 40.5 | deny | deny |
| F6 | extra key | deny | deny |
| F7 | doc ID ≠ caseRef | deny | deny |
| F8 | unknown condition code | deny | deny |
| F9 | 11 documents | deny | deny |
| F10 | overwrite existing enquiry | deny | deny |
| F11 | read enquiry, unauthenticated | deny | deny |
| F12 | read enquiry, DBS staff token | deny | deny |
| F13 | mail with OHT subject | allow | allow |
| S1 | upload declared PDF, enquiry exists | allow | allow |
| S2 | upload declared HEIC, enquiry exists | allow | allow |
| S3 | upload with no enquiry doc | deny | deny |
| S4 | upload to a path not declared in the enquiry | deny | deny |
| S5 | 15 MB file, declared path | deny | deny |
| S6 | wrong content type (text/html), declared path | deny | deny |
| S7 | overwrite an uploaded file | deny | deny |
| S8 | upload under a quick-enquiry ref | deny | deny |
| S9 | read oht/, unauthenticated | deny | deny |
| S10 | read oht/, DBS staff token | deny | deny |
| S11 | metadata of oht/, DBS staff token | deny | deny |
| S12 | delete in oht/, unauthenticated | deny | deny |
| S13 | patients/ upload, unauthenticated (regression) | allow | allow |
| S14 | patients/ read, DBS staff (regression) | allow | allow |

Not covered by the emulator: the 2-hour upload window (`createdAt` is always "now" in a test).
Check it in the live test only if needed; it is the same expression style as the other conditions.

## Deploy and re-enable

1. Publish the Firestore rules, then the Storage rules (accept the cross-service permission prompt).
   In the console diff, only `enquiries` (Firestore) and the new `oht/` block (Storage) should change.
2. On the PR preview, `ONLINE_SUBMISSION_ENABLED` is still `false`, so the live test needs the
   re-enable commit: flip it to `true`, restore the `/records-review` intro text and the ProcedurePage
   line (originals in docs/records-review-outage.md).
3. Live test with one small PDF: check `enquiries/<REF>` (sourceChannel `records-review`), the file under
   Storage `oht/<REF>/`, and the "Yeni OHT talebi" email with "Kaynak: Kayıt incelemesi". Delete the test
   record and file in the console afterwards.
