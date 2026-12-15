# Safeguarding & Support

A calm, guided way to share a safeguarding concern. Plain HTML, CSS and JavaScript: no backend, no accounts, no keys, no storage.

The visitor answers optional questions, picks an investigator, and the site opens their own email app with the report written. Nothing is sent until they press Send.

- `index.html`: all screens and wording
- `css/styles.css`: design
- `js/report.js`: investigator names, emails and phone numbers, and the email layout
- `js/app.js`: steps, email button, copy fallback, clearing answers

## Adding the phone numbers

In `js/report.js`, replace `ANTON_PHONE_NUMBER` and `THURAYA_PHONE_NUMBER` with the real numbers, including the country code. Until then the Call buttons stay switched off. They turn on by themselves once a real number is there.

Windows ignores email links over about 2,000 characters (Arabic text reaches that quickly). For longer reports the button copies the report and asks the visitor to paste it.

Any static host works. The public copy is on GitHub Pages.

When a CSS or JS file changes, raise the `?v=` number in `index.html` so visitors never mix old and new files.
