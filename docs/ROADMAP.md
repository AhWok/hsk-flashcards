# Roadmap

This is a living plan. Dates are targets, not promises, and the order can change as I learn what works.

## v0.1: Core card flip (target: end of December)

- [x] Page layout with one card
- [x] Card data (hanzi, pinyin, word type, meaning in English and Vietnamese, example sentence)
- [x] Flip a card to see the answer
- [x] Switch the meaning language between Vietnamese and English
- [x] Next card

## v0.2: Remembering and scheduling (target: early January)

- [x] Mark a card as remembered or forgotten
- [x] Save progress in `localStorage`
- [x] Review schedule: cards I forget come back sooner, cards I remember come back later
- [x] Unit tests for the scheduling logic

## v0.3: Daily routine (target: mid January)

- [ ] Daily session with a card limit (about 30 minutes)
- [ ] Streak of study days
- [ ] Progress screen with milestones

## v0.4: Managing cards (target: late January)

- [ ] Add, edit and delete my own cards
- [ ] Import cards from a CSV file (with a clear note on the source and licence of the data)

## Later

- [ ] Study by topic, then choose a difficulty
- [ ] Audio for pronunciation, using the browser's speech features
- [ ] Stroke order practice (explore existing open-source libraries first)
- [ ] Themes, possibly unlocked with points

## Ideas I am not building yet

These are bigger projects and are out of scope for the first versions:

- Accounts and a back end to track progress across devices
- A community or forum
- An AI chatbot for practice
- Help from students in other countries to add more languages

## Principles

- Finish and polish one study mode before adding another
- Keep cards and the user's progress in separate data structures
- Write down design decisions, especially the scheduling rules, and explain why
