# /records-review: online submission outage (December 2026)

Status: **re-enabled** with the fix below (branch records-review-fix). From early December 2026 until
then, the page showed a notice asking patients to send records via WhatsApp or email.

Switch: `ONLINE_SUBMISSION_ENABLED` in `app/records-review/RecordsForm.tsx`. Set it to `false` to
show the notice again (for example if the rules are rolled back). The original copy below was
restored when the form was switched back on.

## Why it fails

Firebase project `surgicheck-dbs` is shared with the DBS intake (DbsForm). The deployed rules are
written for DBS only:

- Firestore `cases` accepts only `specialty == 'dbs'` and a fixed key list. RecordsForm writes
  `specialty: <procedure slug>` (e.g. `rhinoplasty-istanbul`) and extra keys (`enquiry`, `documents`, …),
  so **every** RecordsForm write to `cases` is denied.
- Firestore `mail` accepts only the DBS subject pattern (`Yeni DBS başvurusu — Ref: …`). RecordsForm's
  subject (`Yeni kayıt incelemesi: …`) is denied too.
- Even if `cases` accepted it, staff with `clinicId == 'dbs'` can read all of `cases`, so OHT
  enquiries must not be stored there.

## Upload-before-write ordering (the data problem)

`submit()` in RecordsForm:

1. uploads every file to Storage `patients/{caseRef}/documents/{timestamp}_{name}` (this path
   accepts anonymous uploads, and DBS staff can read it);
2. **then** writes the `cases` document, which is denied.

So each failed submission still leaves the patient's photos and medical records in Storage, under a
path DBS staff can read, with no Firestore record pointing to them. The patient sees an error and may
retry, uploading the files again under a new ref.

Action for the owner: check Storage `patients/*/documents/` for orphaned non-DBS uploads (refs with
no matching `cases` document) and delete them.

## Fix status

The fix below is implemented in `RecordsForm.tsx` (switch still off). The tested rules and the
deploy/re-enable steps are in `docs/records-review-rules-draft.md`. Differences from the original
plan: the enquiry lists its file paths before upload (so no later update is needed), and the Storage
rule also checks the enquiry's source and a 2-hour upload window. The mail reuses the
`Yeni OHT talebi` subject, so the `mail` rule does not change.

## Planned fix (original notes)

1. Write to Firestore `enquiries` (as the /quote quick enquiry does), with **document ID = caseRef**,
   `sourceChannel: 'oht-records-review'` and a fixed key list validated by rules.
2. Write the document **first**. Upload files only after the write succeeds.
3. Upload to Storage `oht/{caseRef}/{file}`, not `patients/...`. Storage rule:
   ```
   match /oht/{ref}/{file} {
     allow create: if
       firestore.exists(/databases/(default)/documents/enquiries/$(ref)) &&
       request.resource.size < 15 * 1024 * 1024 &&
       request.resource.contentType.matches('application/pdf|image/.*');
     allow read, update, delete: if false;
   }
   ```
   so uploads are possible only for an existing enquiry, and DBS staff cannot read them.
4. Optionally record uploaded paths afterwards (needs an update rule limited to a `documents` field,
   or a Cloud Function).
5. Mail subject on the OHT pattern, extend the `mail` rule accordingly.
6. Rules tested in the Playground, deployed by the owner, then a live test before re-enabling.

## Original copy (for re-enabling)

`app/records-review/page.tsx` intro paragraph, before this change:

> Tell us what you are considering and upload any photos or records you have. We pass them to the
> treating team and come back with their view and a package quote. This takes about three minutes and
> is not a medical consultation.

`app/components/ProcedurePage.tsx` CTA line, before this change (now points to `/quote?procedure=<slug>`):

```tsx
Prefer to send photos or records? <Link href={`/records-review?procedure=${p.slug}`} style={{ color: '#fff', borderBottom: '1px solid rgba(255,255,255,.6)' }}>Send your details for review</Link>
```
