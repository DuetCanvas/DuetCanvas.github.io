Duet Canvas v1.9 — Website & Android APK Archive
================================================

What's New in v1.9:
- Scalable & Rotatable Brush Strokes in Select Mode:
  * Pinch to resize and twist to rotate brush strokes around their center
    with accurate hit-testing, selection outline, and real-time sync
  * Supports up to 4.5x scaling, persisted cleanly in Firestore
- Push Behind / Bring in Front Layer Ordering:
  * New Back and Front buttons in the Select bar jump the selected object
    behind or in front of the nearest overlapping layer
  * Synced atomically via Firestore batch updates and preserved in the
    Live Wallpaper and Home-Screen Widget
- Streamlined Select Toolbar:
  * Removed redundant +, -, and Rotate buttons since two-finger pinch/twist
    handles scaling and rotation naturally
- Custom Color Picker — Fixed Hue Slider & Visibility (Opacity):
  * Fixed the rainbow Hue slider thumb so it sits centered directly on the
    gradient track
  * Added a Visibility opacity slider with checkerboard preview and 8-digit
    hex (#AARRGGBB) support for translucent brushes and strokes (multi-pass
    brushes fade smoothly as a single unified layer)
- Emoji Visibility (Opacity) Control:
  * Added a Visibility slider right inside the Emojis tray with live opacity
    preview on every emoji chip before placement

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
- downloads/DuetCanvas.apk    Signed Android preview APK (v1.9, API 24+)

How to install the Android app:
1. Copy downloads/DuetCanvas.apk to both Android phones (or download it from
   your GitHub Pages site).
2. Open the APK file and allow installing from unknown apps if prompted.
3. Launch Duet Canvas, sign in with Google, and share your 6-character code or
   clickable https://DuetCanvas.github.io/pair link.
4. Approve your partner's incoming request from the confirmation popup.
