# HSK Flashcards

A small web app for self-learners to review HSK vocabulary with spaced repetition.

> **Status:** early development. Only features listed under "Implemented" actually work.

## Why

I am learning Chinese on my own. Good flashcard tools already exist, but I wanted to build one around my own routine: short daily sessions, example sentences with word types, and a review schedule I understand and can change. It is also a project to practise JavaScript and software design.

## Implemented (v0.2)

- Card flip: see a word, then reveal the answer
- Meanings in English or Vietnamese
- Word type and an example sentence with pinyin and translation
- 50 starter cards (HSK 2.0 levels 1–2) and a card counter
- Mark cards as remembered or forgotten with Leitner-box scheduling (`[0, 1, 3, 7, 14, 30]` days)
- Progress saved in the browser with `localStorage`
- Daily completion banner when all due cards are reviewed

![Screenshot of version 0.1](docs/screenshots/v0.1.png)

## Planned features (version 1)

- Mark a card as remembered or forgotten; cards I find hard come back sooner
- Progress saved in the browser with `localStorage`
- A daily session with a limit (about 30 minutes), a streak, and milestones

The full plan is in [docs/ROADMAP.md](docs/ROADMAP.md).

## Tech

HTML, CSS and vanilla JavaScript. No frameworks and no backend for now.

## Project structure (planned)

```
hsk-flashcards/
├── README.md
├── LICENSE
├── .gitignore
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   └── cards-data.js
└── docs/
    ├── ROADMAP.md
    └── screenshots/
```

## Running locally

Open `index.html` in a browser. There is no build step.

## Data

The starter cards are written by hand. If I import a word list later, its source and licence will be listed here.

## Development notes

- Wrote `js/app.js` and the core interaction logic myself.
- Used Gemini AI to draft an initial CSS framework (navy blue and pearl white palette), then edited and refined `css/style.css` myself.
- Used AI assistance for initial scaffolding, starter card data, and early README/roadmap drafts, reviewed and adjusted by hand.

## Licence

MIT. See [LICENSE](LICENSE).
