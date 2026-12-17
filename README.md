# ClaimNCO | Appointment prep

[Open the public prototype](https://daypdx.github.io/claimnco-prototype/)

Use fictional details only. ClaimNCO helps organize notes, evidence topics and questions before a meeting with a Veterans Service Organization (VSO) representative or another accredited representative. It is independent of VA. Nothing here files a claim, responds to a notice, appoints a representative or preserves a deadline.

## Try it

- Choose **Guide me through it** or go straight to a condition, evidence, a letter, an exam or accredited help. You can start without completing an intake form.
- Add a fictional issue and write questions in your own words. Use evidence topics to organize notes, not as a list of required documents. No file is attached. A blank entry does not mean VA lacks evidence.
- **Ask NCO** has prepared answers, not a live chat. Browse or filter the topics. Check the date and instructions on your actual notice with VA or accredited help. A self-reported stage is not an official claim status.
- **VSO help** links to official search and accreditation resources. A typed area or selected organization is only a note for the packet.
- Open **My packet** from the header. Check the preview, correct any section, then copy, download text or print. Your questions and suggested prompts are labeled separately.
- Use the **Reviewer guide** in the footer for a fictional walk-through. The guide does not send feedback.

## Privacy and limits

The app starts blank. It keeps entries in the open page, with no account, database, document upload, analytics or live VA connection. Reloading or confirming **Clear this session** clears app entries. Copies, downloads and printouts remain separate. The packet includes evidence item names, status and support tags, but leaves out item locations and private item notes. Do not enter real medical information, identifiers, financial details or credentials. Share the site URL, not a packet containing personal information.

GitHub Pages serves the site. External links open other sites. A service worker can cache the program and its local fonts and artwork for later offline use; it does not save cases. Browsers may clear their cache. External sources need an internet connection.

This prototype does not identify benefits, recommend claims, estimate ratings, give medical or legal advice, determine eligibility or replace accredited help. Guidance reviewed December 16, 2026. Confirm current instructions with the linked authorities. A test passing is not a professional review.

## Development

Serve this folder with `python3 -m http.server 8080 --bind 127.0.0.1` and open `http://127.0.0.1:8080/`. The site uses plain HTML, CSS and JavaScript. No build or sign-in is needed. See [Testing](TESTING.md) for the browser checks and the mobile/offline upgrade procedure.

Public Sans and Source Serif 4 are hosted with their [Public Sans license](publicsans-OFL.txt) and [Source Serif 4 license](sourceserif4-OFL.txt).
