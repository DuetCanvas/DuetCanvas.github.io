Duet Canvas v2.0 — Website & Android APK Archive
================================================

What's New in v2.0:
- New Home Hub (5 Spaces on Open):
  * Featured Live Wallpaper Canvas hero card + balanced 2x2 grid for:
    1. Live Wallpaper Canvas (full synced studio, live wallpaper & widget)
    2. Shared Infinity Canvas (couple-synced blueprint board)
    3. Personal Infinity Canvas (strictly private solo sketchbook)
    4. Chat (couples private thread)
    5. Haptic (luminous aurora light orbs & live vibration lounge)
- Shared & Personal Infinity Canvases:
  * Procedural fine blueprint graph lines centered at (0, 0)
  * Two-finger pinch-to-zoom & drag-to-pan (plus one-handed Pan toggle)
  * Move icon menu to jump to Last Object or Center (0, 0), with live coords
  * Full brush engine, Select (pinch scale/rotate strokes), Back/Front layer
    ordering, Color & Emoji Visibility sliders, Text, and cropped Photos
  * Personal Infinity Canvas is strictly owner-only in Firestore security rules
- Couples Chat:
  * Private thread supporting text messages, quick emojis, cropped Gallery &
    Instant Camera photos, and animated Heart Nudges with heartbeat vibration
  * Full-screen photo preview and delete-own-message confirmation
- Haptic Touch Lounge:
  * Violet and warm rose aurora balls gravitating toward touch areas behind a
    luminous blur layer so they radiate like soft light sources
  * Real-time vibration feedback felt by the other partner + Pulse burst
  * "Feel my own feedback too" checkbox persisted on your device

Also included from v1.9:
- Scalable & Rotatable Brush Strokes in Select Mode
- Push Behind / Bring in Front Layer Ordering (Back / Front buttons)
- Centered Hue slider & Visibility opacity sliders for custom colors & emojis

Also included from v1.8:
- Code & Clickable Link Pairing Only (No Email Needed):
  * Pairing uses only your random 6-character code or shareable link:
    https://DuetCanvas.github.io/pair?code=XXXXXX
  * Includes GitHub Pages App Links support:
    - pair/index.html (opens Duet Canvas directly, offers Copy Code & APK link)
    - 404.html (ensures /pair links resolve cleanly on GitHub Pages)
    - .well-known/assetlinks.json (Android App Links verification for the APK)
- Owner Confirmation Before Pairing:
  * Requesters send a pending request; the canvas owner taps Accept & Pair or
    Decline in an in-app confirmation popup (enforced by Firestore rules)
- Crop, Scale, Move & Frame Controls for ALL Image Imports:
  * Gallery, photo replacement, Instant Camera, and Background Images all open
    in the interactive crop editor before placement
- Full-Bar Vertical Dragging (Fixed X, Variable Y):
  * Slide the top bar, transform bar, or bottom dock vertically out of the way;
    reopening resets every bar cleanly

GitHub Pages Setup (to activate clickable links):
1. Upload the ENTIRE contents of this website/ folder (including the hidden
   .well-known/assetlinks.json folder, pair/index.html, and 404.html) to the
   root of your DuetCanvas.github.io GitHub repository.
2. Enable GitHub Pages on the main branch root.
3. Once live, https://DuetCanvas.github.io/pair?code=XXXXXX links become
   clickable in messaging apps and open Duet Canvas directly on Android.
   (If you later sign a separate Play/release APK with your own keystore, add
   that keystore's SHA-256 fingerprint to .well-known/assetlinks.json.)

Contents:
- index.html                  Promotional landing page with interactive demo
- pair/index.html             Clickable pairing link landing & app launcher
- 404.html                    GitHub Pages /pair route redirect helper
- .well-known/assetlinks.json Android App Links verification file
- styles.css                  Royal Iris & Slate Plum styles (Light & Dark)
- app.js                      Interactive canvas demo
- assets/                     High-resolution artwork & backdrop textures
- downloads/DuetCanvas.apk    Signed Android preview APK (v2.0, API 24+)

How to install the Android app:
1. Copy downloads/DuetCanvas.apk to both Android phones (or download it from
   your GitHub Pages site).
2. Open the APK file and allow installing from unknown apps if prompted.
3. Launch Duet Canvas, sign in with Google, and share your 6-character code or
   clickable https://DuetCanvas.github.io/pair link.
4. Approve your partner's incoming request from the confirmation popup.
