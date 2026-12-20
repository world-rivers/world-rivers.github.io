# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS with no build step, hosted on GitHub Pages at `world-rivers.github.io` (proposed by Claude in the first round; the user accepted the plan). Video list lives in `data/videos.js` so new rivers are added without touching HTML.

## Users

- Viewers who found a World Rivers video or reel on YouTube, Facebook or TikTok and want to see what else exists and where to watch it.
- Spanish speakers (Colombia first, Latin America) and an international English-speaking audience.
- Jorge, the creator, who updates the list of videos by hand after each upload.

## Product Purpose

Present the World Rivers project and send visitors straight to each video on the platform they prefer: full-length flyovers on YouTube, and short reels on YouTube Shorts, Facebook and TikTok. Success: a visitor understands the idea in seconds and reaches a video in one click.

## Positioning

Continuous satellite flyovers that follow one river from source to mouth at a fixed scale, with no narration. Real Copernicus Sentinel-2 imagery (10 m) along the exact channel traced from GEOGLOWS (and IGAC in Colombia), towns labeled from OpenStreetMap. A few Colombian videos use 1 m high-resolution imagery (not published yet: do not mention them on the site until they are).

## Operating Context

- New videos arrive in pairs: one river of the world + one Colombian river, each with a long video and several reels.
- Long videos and reels have multilingual subtitles (es, en, fr, ru, zh, ar); the site itself is Spanish and English only.
- Language is chosen from the browser language (Spanish → es, anything else → en), with a manual ES/EN switch that is remembered. No IP geolocation (user decision).
- Platforms on the site: YouTube, Facebook, Instagram (added 19 Dec 2026, account @world_rivers__) and TikTok. Instagram takes videos up to 20 minutes, so some long flyovers are not there and show no Instagram button.

## Capabilities and Constraints

- No backend; GitHub Pages only.
- Individual video URLs are not known yet: `data/videos.js` has empty slots; empty links fall back to the channel page.
- Channel URLs: YouTube `UC5pqdGZcXtpsfUHL9JDLBiQ`, Facebook page id `61595658071878`, Instagram `@world_rivers__` (two underscores), TikTok `@world_rivers_`.
- The project is not monetized; no ads, no tracking.

## Brand Commitments

- Name "World Rivers", handle `@world_rivers_`.
- Tagline in use: "Rivers from source to mouth, seen from space" / "Ríos del mundo vistos desde el espacio".
- Born in Colombia, watching rivers from the road.
- On-screen credits style: "Contains modified Copernicus Sentinel data · Place names © OpenStreetMap contributors".

## Evidence on Hand

- Published or packaged: Nile (6,802 km route, 44:36), Paraná (4,519 km route, 27:31), Magdalena (1,730 km route), Cusiana, and three high-resolution Colombian videos (Río Negro 19:43, Cusiana 17:37, Magdalena Honda–La Dorada 8:40). Murray is packaged, pending upload.
- No view counts, subscriber numbers, testimonials or press exist; do not invent them.
- Thumbnails live on the creator's disk (not available to this build); imagery on the site comes from Sentinel-2 L2A via Microsoft Planetary Computer.

## Product Principles

1. The river is the content: imagery first, interface second.
2. One click from any river to the platform the visitor uses.
3. Honest data: lengths and durations from the project's own routes; no invented metrics.
4. Easy to maintain by hand: adding a river is editing one JSON entry.
