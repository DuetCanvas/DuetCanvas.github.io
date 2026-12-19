Duet Canvas v1.7 — Website & Android APK Archive
================================================

What's New in v1.7:
- Fixed Brush-Tap Behavior:
  * Tapping while a brush is active no longer accidentally switches into selection
- Email-Based User Pairing & Automatic Deep-Link Pairing:
  * Pairing is anchored to your fixed Google email and derived 6-character code
  * Exact-lookup SHA-256 email directory (pairEmails) lets partners enter an email
    address or 6-character code
  * Opening a duetcanvas://pair or https://duetcanvas.app/pair link pairs
    automatically on launch when signed in
  * Renamed "Leave Shared Canvas" to "Unpair Partner"
- Gallery Image Crop & Framing Studio:
  * Interactive pan/drag crop preview, zoom slider, and aspect ratios (1:1, 4:5,
    4:3, Full) when importing from Gallery
  * Five selectable frames: Rounded, Polaroid, Circle, Editorial, and Borderless
  * Instant Camera photos keep the signature minimal rounded-square frame with
    soft shadow and top-left camera badge icon
- Scalable & Rotatable Emojis Above the Keyboard:
  * Emoji panel now rises cleanly above the soft keyboard when open
  * Emojis and stamps support pinch/toolbar scaling and 15-degree rotation
- Notebook Artistic Background (17 Total):
  * Added lined ivory Notebook ruled paper with double rose margin and punch holes
- Vertically Draggable Studio Bars (Fixed X):
  * Top presence bar and bottom transform toolbar drag smoothly along Y with fixed
    X and reset to their default positions whenever you reopen the canvas
- Reliable Home / Lock Screen Unlock Switching:
  * Improved keyguard/unlock detection with ACTION_USER_UNLOCKED handling,
    delayed unlock re-checks, and forced config reload on wake/visibility changes

Contents:
- index.html                  Promotional landing page with interactive canvas demo
- styles.css                  Royal Iris & Slate Plum styles (Light & Dark modes)
- app.js                      Interactive canvas demo with text/photo layers & solid/image bg
- assets/                     High-resolution artwork & backdrop textures
- downloads/DuetCanvas.apk    Signed Android preview APK (v1.7, Android 7.0+ / API 24+)

How to preview the website:
Open index.html in any modern web browser.

How to install the Android app:
1. Copy downloads/DuetCanvas.apk to both Android phones.
2. Open the APK file and allow installing from unknown apps if prompted.
3. Launch Duet Canvas, sign in with Google, and tap your partner's pairing link
   to pair automatically (or enter their Google email or 6-character code).
4. Open Studio Settings to configure Home & Lock Screen live/static wallpaper
   modes, toggle Dark Mode, or pin the cute 2x1 envelope widget.
