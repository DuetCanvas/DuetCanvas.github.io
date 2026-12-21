Duet Canvas v3.0 — Website, Cloudflare Worker & Android APK Archive
===================================================================

What's New in v3.0:
- Opens straight onto the Home page (no redirect to pairing on launch)
- Top-right Settings button on Home (Sign Out moved inside Settings)
- Plain-language names across app and website:
  * Home Wallpaper (shared live home & lock wallpaper canvas)
  * Shared Space (endless shared drawing board with background picker & toolbar arrows)
  * Private Space (private endless sketchbook with background picker & toolbar arrows)
  * Chat (messages, voice calls, delivered/seen ticks, emoji reactions & vibration-only alerts)
  * Haptic (4-mode precision touch controller)
  * Settings (edit display name, theme, partner link, closed-app push URL, optional TURN, sign out)
- Home Wallpaper top-right button is now Clear Canvas (with confirmation popup)
- Fixed exact 1:1 finger tracking when dragging photos inside the crop dialog
- Chat Voice Calls (WebRTC 1-on-1 audio):
  * Auto-reconnect when either side's internet drops
  * Clear banner notifying both users who lost connection
  * Free STUN built in + optional TURN fields in Settings for strict mobile data
  * High-priority incoming call ring alert even when the app is closed
- Chat Delivered / Seen Ticks (like WhatsApp) + Emoji Reactions + Vibration-Only Alerts
- 4-Mode Precision Haptic Controller:
  * First finger X = Amplitude (strength)
  * First finger Y = Pulse repetition rate (top fast, bottom slow)
  * Two-finger pinch distance = Pulse duration (20ms–260ms)
  * Double-tap anywhere (or tap top-right Mode badge) to switch:
    - Mode A: Continuous (consistent pulse spacing)
    - Mode B: Grouped (pairs of pulses separated by longer pauses)
    - Mode C: Variable (controlled wave variation in spacing)
    - Mode D: Random (organic random spacing, duration & amplitude)
  * Batched ~1/sec waveform bursts keep closed-app haptics well inside 100,000 free requests/day

Free Closed-App Push Setup (No Credit Card Required):
See cloudflare-worker/README.md (also copied into website/worker/README.md) for the
5-minute setup using Cloudflare's free tier (100,000 requests/day, no card needed).
Once deployed, paste your Worker URL into Settings -> Closed-App Alerts on both phones.

Contents:
- index.html                  Promotional landing page with interactive demo
- pair/index.html             Clickable pairing link landing & app launcher
- 404.html                    GitHub Pages /pair route redirect helper
- .well-known/assetlinks.json Android App Links verification file
- worker/worker.js            Free Cloudflare Worker FCM HTTP v1 relay script
- worker/README.md            Step-by-step push relay setup guide
- styles.css                  Royal Iris & Slate Plum styles (Light & Dark)
- app.js                      Interactive canvas demo
- assets/                     High-resolution artwork & backdrop textures
- downloads/DuetCanvas.apk    Signed Android preview APK (v3.0, API 24+)

How to install the Android app:
1. Copy downloads/DuetCanvas.apk to both Android phones (or download it from
   your GitHub Pages site).
2. Open the APK file and allow installing from unknown apps if prompted.
3. Launch Duet Canvas, sign in with Google, and choose your space on Home.
4. Optional for closed-app alerts & ringing: deploy worker/worker.js and paste
   your Worker URL in Settings.
