# mrwright-preview-modern

**Design Preview (Bold Modern)** for Mischa Wright Insurance Agency (Mr Wright Insures / Trusted LTC).

## Preview Safeguards (Flip Before Launch)
- Every HTML page currently includes `<meta name="robots" content="noindex,nofollow">` so search engines do not index this preview.
- `robots.txt` is currently set to `Disallow: /`.
- Forms on `book.html` are **preview-only** and do not submit anywhere.
- `portal.html` is a **placeholder** with no login fields and no file uploads; client documents are never collected on static hosting.

### To Prepare for Production Launch
1. Remove `<meta name="robots" content="noindex,nofollow">` from all HTML pages and update `robots.txt` to `Allow: /`.
2. Connect the inquiry form on `book.html` to an approved form-to-email endpoint.
3. Update canonical URLs and JSON-LD URLs to the production domain.
4. Link the Client Portal button to a vetted third-party secure upload / e-signature service (e.g., DocuSign) once configured.
