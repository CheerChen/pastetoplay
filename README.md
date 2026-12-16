# PasteToPlay

VR video player for Meta Quest. Paste a link, it just plays.

🌐 [pastetoplay.app](https://pastetoplay.app) · 🛒 [Meta Horizon Store](https://www.meta.com/experiences/pastetoplay-180360-vr-video-player/1231909206675936/)

## What it does

- Paste a video URL from the Quest clipboard, or type one with the in-app keyboard; paste several links, one per line, to play them as a queue
- Auto-detects flat, VR180, 360, SBS, TB, and dual-fisheye from the actual video frames, and remembers each video's format
- Theater mode for flat videos: passthrough, curved screen, follow your view
- Recent links with covers; resume playback for direct links and DLNA
- DLNA browsing from media servers on your local network
- Native ExoPlayer decoding: MP4, HLS, DASH, SmoothStreaming
- UI in English, 简体中文, 繁體中文, 日本語, 한국어
- No accounts, no analytics, no server

## This repo

GitHub Pages source for [pastetoplay.app](https://pastetoplay.app). The app itself is developed in a private repo.

## Homepage animation

`_art/art.js` builds the headset, panorama, projection mesh, theater and history cards in Three.js. `_art/tour.js` controls playback. Run `npm ci && npm run build` inside `_art/` after editing either file. Commit the generated `assets/tour.js` with the sources; GitHub Pages needs no build step. The static fallback is `assets/headset.webp`. Serve the repository root over HTTP to preview the module.
