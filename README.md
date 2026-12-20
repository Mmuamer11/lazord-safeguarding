# Safeguarding & Support

A calm, guided way to share a safeguarding concern, in English and Arabic. Plain HTML, CSS and JavaScript: no backend, no accounts, no keys, no storage.

The home page offers three pathways:

- **Raise a Concern**: the visitor answers optional questions, picks an investigator, and the site opens their own email app with the report written. Nothing is sent until they press Send.
- **Understand Safeguarding** (`#understand`): what safeguarding means, why it matters, its values and what it helps prevent.
- **Read Policies** (`#policies`): official documents to view or download. Until documents are added it shows "Official safeguarding policies and guidelines will be published here."

## Files

- `index.html`: all screens and the English wording
- `css/styles.css`: design, including right-to-left layout for Arabic
- `js/i18n.js`: the Arabic wording and the language switch
- `js/report.js`: investigator names, emails and phone numbers, and the email layout (in both languages)
- `js/policies.js`: the list of published policy documents
- `js/app.js`: screens, steps, email button, copy fallback, clearing answers, policy cards
- `js/motion.js`: gentle entrance and hover motion (optional; switched off when the visitor prefers reduced motion)

## Languages

English text lives in `index.html`. Every translated element has a `data-t="key"` attribute, and its Arabic text sits under the same key in `js/i18n.js`. When you change English wording, update the Arabic under the same key.

The language is kept in the address (`?lang=ar`), not in cookies or storage. With no `?lang`, the page follows the browser's language. The email to the investigator is written in the language the visitor used.

## Adding policy documents

1. Put the PDF in a `docs/` folder, for example `docs/safeguarding-policy.pdf`.
2. Add an entry to `js/policies.js` (the format is described at the top of that file).

The neutral message is replaced by a card with the title, description, publication date, language, and View and Download buttons.

## Adding the phone numbers

In `js/report.js`, replace `ANTON_PHONE_NUMBER` and `THURAYA_PHONE_NUMBER` with the real numbers, including the country code. Until then the Call buttons stay switched off. They turn on by themselves once a real number is there.

Windows ignores email links over about 2,000 characters (Arabic text reaches that quickly). For longer reports the button copies the report and asks the visitor to paste it.

Any static host works. The public copy is on GitHub Pages.

When a CSS or JS file changes, raise the `?v=` number in `index.html` so visitors never mix old and new files.
