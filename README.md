# OSINT Field Academy

A hands-on course for learning open-source intelligence (OSINT), from first search to full investigation. It runs entirely in the browser as one HTML file. No install, no server, no AI.

## What is inside

- **Training path** – 5 levels, 42 short lessons. Each lesson has animated theory in four cards, a worked example, its own three-part workbook and a drill.
- **Toolkit** – 25 tools that work in the page (search operator builder, photo data reader, sun and shadow clock, email header reader, link chart and more) and a catalogue of 211 outside tools. Every tool says what it does, when to use it, why, and how in steps.
- **Case files** – 30 practice investigations with graded questions and a model report: 10 core cases, and 20 rebuilt from real, documented investigations (photo location data, deleted posts, cloned news sites, shell companies, ship and flight tracking and more).
- **Specialise** – 8 tracks for different fields (geopolitics, political consulting, healthcare and others).
- **Case notebook** – 17 client briefs (supplier check, phishing email, brand impersonation, leaked memo, charity appeal and others), an approach with hints for each step, and a report that fills itself in.
- **Final assessment** – 20 questions.

## Use it

Open `index.html` in any modern browser.

Progress, workbook answers and notebook cases are saved in that browser only (localStorage). An internet connection is needed only for the fonts and for outside links you choose to open.

To put it online with GitHub Pages: repository **Settings → Pages → Deploy from a branch → main / root**.

## Change it

The page is built from the parts in `src/`, joined in file-name order:

```
python3 build.py
```

This rewrites `index.html` and, if Node.js is installed, checks the script for syntax errors.

## Notes

- All names, accounts, addresses and data in the lessons and cases are invented for practice. Example domains use `.example`. The 20 real-world cases each name the real investigation they are modelled on and link to a published account of it. The exercise itself uses invented data.
- Links to outside tools were not all tested; some may have moved.
- Use these skills lawfully and only on information that is public. Level 1 includes a lesson on law, ethics and when to stop.
