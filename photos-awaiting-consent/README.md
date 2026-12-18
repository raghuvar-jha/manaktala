# Photos awaiting consent

These photos show patients (docs/CONTENT.md §13). Anything in `public/` can be
opened by its URL even when no page uses it, so they are kept here instead.

Once the hospital confirms written consent for a photo:

1. Move the file to `public/images/hospital/`.
2. In `src/data/photos.json`, set its `consentConfirmed` and `isPublished` to `true`.
3. Run `npm run seed -- --force` if the site uses a database, then redeploy.

A test fails if a patient photo is in `public/` without `consentConfirmed`.
