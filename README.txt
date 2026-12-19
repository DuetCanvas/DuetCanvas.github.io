Duet Canvas v1.8 — Website & Android APK Archive
================================================

What's New in v1.8:
- Code & Clickable Link Pairing Only (No Email Needed):
  * Removed email-based pairing completely—pairing uses only your random
    6-character code or shareable link:
    https://DuetCanvas.github.io/pair?code=XXXXXX
  * Includes GitHub Pages App Links support:
    - pair/index.html (opens Duet Canvas directly, offers Copy Code & APK link)
    - 404.html (ensures /pair links resolve cleanly on GitHub Pages)
    - .well-known/assetlinks.json (Android App Links verification for the APK)
- Owner Confirmation Before Pairing:
  * Opening a pairing link or entering a code sends a pending request instead
    of auto-joining immediately
  * Requesters see a waiting card with a Cancel Request button
  * The canvas owner receives an in-app confirmation popup (Accept & Pair /
    Decline) on either PairingScreen or StudioScreen
  * Enforced at the database layer in Firestore security rules
- Crop, Scale, Move & Frame Controls for ALL Image Imports:
  * Gallery photo layer, photo replacement, Instant Camera shots, AND
    Background Images now all open in the interactive crop editor BEFORE
    being placed on the canvas
  * Two-finger pinch-to-zoom, drag-to-move, +/- zoom buttons & slider (1x–4x),
    scrollable controls so nothing clips on small screens
  * Gallery layers include 5 selectable frames (Rounded, Polaroid, Circle,
    Editorial, Borderless); Instant Camera preserves its fixed minimal
    rounded-square frame and top-left camera badge icon
- Full-Bar Vertical Dragging (Fixed X, Variable Y):
  * Drag anywhere on the top bar, contextual transform bar, or bottom tool dock
    to slide them vertically out of the way while keeping taps and horizontal
    scrolling intact
  * Reopening the canvas resets every bar back to its original position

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
- downloads/DuetCanvas.apk    Signed Android preview APK (v1.8, API 24+)

How to install the Android app:
1. Copy downloads/DuetCanvas.apk to both Android phones (or download it from
   your GitHub Pages site).
2. Open the APK file and allow installing from unknown apps if prompted.
3. Launch Duet Canvas, sign in with Google, and share your 6-character code or
   clickable https://DuetCanvas.github.io/pair link.
4. Approve your partner's incoming request from the confirmation popup.
