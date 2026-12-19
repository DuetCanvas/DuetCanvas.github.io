Duet Canvas v1.6 — Website & Android APK Archive
================================================

What's New in v1.6:
- Professional Violet Identity (Royal Iris & Slate Plum):
  * Clean light & midnight plum dark themes across every studio screen
- Draggable Studio Controls:
  * Top and bottom canvas bars can be dragged vertically (fixed X, variable Y)
    so you can paint anywhere beneath them; they reset neatly on relaunch
- User-Based Pairing & Shareable Deep Links:
  * Each user now has a personal 6-character pairing code backed by pairCodes
  * Shareable links (https://duetcanvas.app/pair?code=... and duetcanvas://pair)
    open directly inside Duet Canvas with a one-tap Pair Now invite banner
- Select & Select Behind Tool:
  * New Select icon left of Brushes; tap any object (stroke, emoji, text, or
    photo) and cycle through overlapping layers with Select Behind
  * Replace Photo in place (keeping position, size & rotation), edit text,
    drag strokes/emojis to reposition, or delete any object collaboratively
- Emojis Tool (Replaces Stamps):
  * Curated cute Unicode emoji grid plus a custom keyboard emoji input
- Instant Camera & Minimal Rounded-Square Photo Framing:
  * Take photos directly with Instant Camera or pick from Gallery
  * Photos appear in a minimal rounded-square frame with soft shadow and a tiny
    top-left source badge icon inside the image
- 16 Varied Artistic Backgrounds with Real Thumbnails:
  * Added Marble Mist, Sunset Dusk, Watercolor Bloom, and Blueprint Grid
  * Renamed to "Artistic Background" with real cached procedural miniatures
  * Renamed "Palette" to "Color"; global Brushes icon stays highlighted when
    painting with any brush style
- Smart Home & Lock Screen Live Wallpaper Controls:
  * Separate Home Screen and Lock Screen settings with "Remove / Set Static"
    (Solid Color, Artistic Background, or Custom Image)
  * Automatically switches between Live Canvas and Static when locking/unlocking
    at exact 1:1 native screen resolution
- Cute & Original 2x1 Painter's Envelope Widget:
  * Redesigned violet-and-cream stitched envelope card with wax seal heart
- Hardened Sign-In & Session Persistence:
  * Silent token-refresh retry, debounced auth state listener, session-epoch
    ViewModel lifecycle, and onResume health check

Contents:
- index.html                  Promotional landing page with interactive canvas demo
- styles.css                  Royal Iris & Slate Plum styles (Light & Dark modes)
- app.js                      Interactive canvas demo with text/photo layers & solid/image bg
- assets/                     High-resolution artwork & backdrop textures
- downloads/DuetCanvas.apk    Signed Android preview APK (v1.6, Android 7.0+ / API 24+)

How to preview the website:
Open index.html in any modern web browser.

How to install the Android app:
1. Copy downloads/DuetCanvas.apk to both Android phones.
2. Open the APK file and allow installing from unknown apps if prompted.
3. Launch Duet Canvas, sign in with Google, and share your personal pairing
   code or link (or tap your partner's link to pair automatically).
4. Open Studio Settings to configure Home & Lock Screen live/static wallpaper
   modes, toggle Dark Mode, or pin the cute 2x1 envelope widget.
