# Azmari V11 — web-source snapshot

This folder contains the original plaintext HTML, CSS and JavaScript assets recovered from the developer's V11 Google Play release-candidate AAB. They are source files bundled unchanged in the application package, not a reconstruction of its compiled Android code. The archived V7 web edition remains at the repository root in `assets/`.

## Run

From the repository root, run:

```sh
python -m http.server 8000
```

Open `http://localhost:8000/versions/v11-web/` in a modern browser. The browser edition uses localStorage where the Android build uses the native Vault interface. Progress is browser- and origin-specific. Use a separate port or browser profile to keep V7 and V11 saves separate.

## What's included

- Original 5×5 board, movement and trap rules, with "Sheep" used for Army in newer screens.
- `strategy.js`, the V11 AI with bounded iterative search, legal-move selection, alpha-beta pruning, tactical scoring and repetition avoidance.
- Campaign and two-player play, local profile, match records and replays, achievements, daily chest, coin and diamond shop.
- 50 campaign levels, 17 board themes, 17 Azmari and 16 Sheep cosmetic choices in the source.
- Offline core gameplay; Google login and rewarded ads are not implemented in this source snapshot.

## Public-source adjustments and boundaries

The original V11 AAB provided the browser files as plaintext. This snapshot keeps the logic and replaces private direct feedback contacts with local drafts, updates the privacy screen, and reuses the byte-identical, already public lion artwork. The new animal sprite sheets, splash raster and recorded tap sound are excluded because their redistribution provenance was not established. Simple CSS A/S tokens and a gradient replace omitted graphics; the original Web Audio gameplay effects remain. The browser edition is not visually identical to the packaged Android game.

The native Android wrapper, native SQLite Vault/reminder adapters, build configuration, signing keys, APK and AAB are not included. This folder alone cannot build or update the Play Store app. Android-specific features and performance require the original project and physical-device testing.

## Checks

```sh
node versions/v11-web/web-smoke-test.cjs
```

The smoke test loads the actual index.html script order with a local DOM/storage stub and checks the splash/home, legal opening, first turn, army and lion counts, center restriction, perimeter trap positions, AI legal moves across three difficulties, 13-capture victory, collection counts and shop/privacy/feedback rendering. JavaScript syntax checks also pass. This is not a full browser or native device test.

**Designed by Habib ur Rahman — Future Wala.**
