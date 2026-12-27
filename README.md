# Azmari

A local, offline strategy board game by **Habib ur Rahman**, under Future Wala. I wanted to bring a traditional lion-versus-army board game into a phone-friendly format, so the focus is on the tactical rules and playing without an internet connection.

## About this source snapshot

This repository contains the editable web gameplay reference from **Azmari V7** (HTML, CSS and JavaScript). It runs in a browser and was designed to be embedded in an Android WebView. V8, the later redesign, is not included here. The Android wrapper, application signing configuration and APK build system were not available in the reference archive; this is not a complete Android build project.

## Gameplay

- Play on a connected 5 × 5 board with two Azmari lions and 20 Army soldiers in four stacks.
- The lions move first and can jump one soldier at a time into an empty landing point. Capture 13 soldiers to win.
- The centre becomes available to the lions by capture only after either lion visits a corner.
- The Army moves a soldier along a connected line into an empty point. It wins by trapping both lions in the permitted outer-square diagonal formation.
- Campaign mode contains 50 levels with three difficulty settings and six board themes.
- Play on one device with a friend, track match history, and save progress locally.
- Sound effects use the browser's Web Audio API; a match hint is available once per side.

## Run locally

With Python installed, run from the repository root:

```sh
python -m http.server 8000
```

Open `http://localhost:8000/assets/` in a modern browser. Browser storage stays on that device and origin. Android-only reminder controls require the original native bridge and are hidden in a normal browser.

## Source layout

- `assets/board.js` — board graph and legal paths.
- `assets/rules.js` — game state, move validation, win conditions and AI.
- `assets/game.js` — campaign, game screens and local progress.
- `assets/table.js` — same-device play and feedback draft interface.
- `assets/feedback.js` — sound and movement effects.
- `assets/index.html` and `assets/style.css` — application entry point and presentation.

The public copy omits private payment details, direct messaging contacts and the old APK/signing helpers. The feedback draft remains local; automatic donation prompts are disabled. No signing keys, compiled APKs or third-party audio files are included.

## Author

Habib ur Rahman — Future Wala. Project code is provided for viewing and study; no additional license is granted by this README.
