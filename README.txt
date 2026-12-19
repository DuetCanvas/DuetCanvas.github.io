Duet Canvas v4 — Website & Android APK Archive
==============================================

What's New in v4:
- Fixed "permission denied" errors after Clear Canvas -> Leave -> Sign Out by
  detaching listeners before leave/sign-out, verifying room membership before
  writes/relinks, adding stale-room auto-recovery, adding resource != null
  guards in Firestore rules, and sorting strokes/snapshots client-side
- Stacked strokes, stamps, text, and photos chronologically so brushes paint
  in front of images while text & photo layers stay selectable behind brushes
- Glowing multi-pass Sparkle brush stars with colored halos & warm twinkle dots
- Renamed "Canvas" dock button to "Background" and added 6 new varied artistic
  backdrops (12 total): Aurora Night, Terracotta Arch, Botanical Sage, Dreamy
  Lavender, Ocean Horizon, and Dot Journal
- Added custom color picker at the end of Solid Color backgrounds and as the
  first swatch in Palette (followed by persistent recent colors + extra hues)
- Auto-scrolls the Brushes tray on open so the active brush is visible right away
- Redesigned the 2x1 Home Widget with a cute layered stitched pillow vector,
  pastel blobs, mini heart, and twinkling stars, pinned directly from Settings

Contents:
- index.html                  Promotional landing page with interactive canvas demo
- styles.css                  Warm Atelier editorial styles with Light & Dark themes
- app.js                      Interactive canvas demo with text/photo layers & solid/image bg
- assets/                     High-resolution artwork & backdrop textures
- downloads/DuetCanvas.apk    Signed Android preview APK (v4, Android 7.0+ / API 24+)

How to preview the website:
Open index.html in any modern web browser.

How to install the Android app:
1. Copy downloads/DuetCanvas.apk to your Android phone.
2. Open the APK file and allow installing from unknown apps if prompted.
3. Launch Duet Canvas, sign in with Google, create a shared canvas or join
   your partner using their 6-character invite code.
4. Open Studio Settings inside the app to toggle Dark Mode, set the Live Wallpaper,
   or tap "Add Home Widget" to pin the cute 2x1 "Tap to paint together" widget.
   (Android shows its standard single confirmation sheet before placing the widget.)
