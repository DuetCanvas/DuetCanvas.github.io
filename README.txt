Duet Canvas v5 — Website & Android APK Archive
==============================================

What's New in v5:
- Fixed live wallpaper scaling & blur: DuetWallpaperService now renders the
  actual vector canvas state off-thread directly at the device's exact native
  1:1 SurfaceHolder pixel resolution (no 720x1280 downscale, no aspect-ratio
  crop, zero double-filtering blur) and blits pixel-for-pixel onto the surface
- Fixed the "Create Our Canvas" -> "That shared canvas is no longer active" bug:
  * Eliminated the Firestore race condition where local pending-write profile
    updates opened canvas listeners before the atomic create/join batch finished
    committing on the server
  * Added server confirmation (Source.SERVER) on create/join before attaching
    listeners and pre-seeding the studio canvas immediately
  * Added guarded isMutatingRoom transitions and server-verified CanvasHealth
    retries so transient blips or offline states never wipe a user's canvasId
  * Cancelled duplicate profile listeners on bootstrap retry
- Includes all v4 improvements: chronological layer stacking with selectable
  text/photos behind brushes, glowing Sparkle stars, custom color picker &
  persistent recent colors, Brushes auto-scroll, 12 varied backdrops, Background
  dock label, and the cute pillow-shaped 2x1 Home Widget

Contents:
- index.html                  Promotional landing page with interactive canvas demo
- styles.css                  Warm Atelier editorial styles with Light & Dark themes
- app.js                      Interactive canvas demo with text/photo layers & solid/image bg
- assets/                     High-resolution artwork & backdrop textures
- downloads/DuetCanvas.apk    Signed Android preview APK (v5, Android 7.0+ / API 24+)

How to preview the website:
Open index.html in any modern web browser.

How to install the Android app:
1. Copy downloads/DuetCanvas.apk to your Android phone.
2. Open the APK file and allow installing from unknown apps if prompted.
3. Launch Duet Canvas, sign in with Google, create a shared canvas or join
   your partner using their 6-character invite code.
4. Open Studio Settings to toggle Dark Mode, set the crisp native-resolution
   Live Wallpaper, or tap "Add Home Widget" to pin the cute 2x1 widget.
