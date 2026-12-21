# Sonacella landing page

The site is published with GitHub Pages from the `pages` branch.

The Sonacella Station Cards Edge extension has a separate policy at
`station-cards/privacy.html`, linked from the footer. Use the policy text from
`privacy.html` in the published extension ZIP and retain the site stylesheet.
The Android app policy lives at `privacy.html`.

## Page structure

- Keep the permanent `.hero` introduction separate from feature-specific content.
  It contains the product headline, store and social-profile links, and the promotional video.
  Its social links group Instagram, Pinterest and TikTok on the first row, with
  Telegram news and Community chat together below. The footer lists these five
  destinations in the same order. Keep their URLs consistent across both areas.
  The official Telegram channel is `https://t.me/sonacella`; the chat for station
  cards, questions and discoveries is `https://t.me/SonacellaChat`.
  Permanent refers to its content role; it does not stick to the viewport on scroll.
- Sonacella Guides (`#features`) opens on `#share-radio`, followed by Radio,
  MP3 and Chapters. Keep card IDs aligned with the
  header links so direct links select the corresponding card. Each card keeps
  its own screenshot gallery.
  Add future feature cards inside the same carousel with a unique ID and a
  `data-carousel-slide` attribute.
  For a step-by-step guide, use a `data-gallery data-guide` figure with linked
  4:5 images, descriptive alt text and short captions. Use only public-safe
  device captures. The first guide uses Sonacella Standard on a Galaxy A30.
  Check arrows, horizontal swipes, keyboard navigation and full-size links.
  Changing steps must leave the parent card selected. Without JavaScript all
  steps remain visible in order. Keep the station request link pointed at
  the community chat.
- Add new releases above older entries in the Releases section. Keep screenshots
  in `assets/releases/<version>/` so the main feature galleries can stay stable.
- The independent `#station-collection` section presents collection promos in a
  manually controlled gallery with side arrows. Each `.promo-slide` supplies its
  caption and watch destination through data attributes. Switching slides
  stops the outgoing player, updates the counter and link, and restores its cover.
  Add a slide and poster for each new collection. YouTube promos use `data-video`,
  while a locally hosted MP4 uses `data-video-src`. The Christmas promo shows the
  Azinity Music attribution below its caption.
- The `#station-cards` menu link introduces clipboard import and points to
  `discover/`. The collections page shows one theme and one station at a time.
  Each card exposes a single-station catalog JSON and an optional QR for the
  same station. Each theme can also copy or download the entire collection. Keep
  the cards, QR codes and files in `discover/collections/` in sync. The Edge extension download and description
  are at `discover/#extension`.
- `carousel.js` drives the feature and release carousels. The release carousel
  shows one release at a time, newest first, with Newer/Older buttons,
  a live position/version label and horizontal touch swipes. Navigation stops at
  either end; there is no automatic advance. Keep each release ID stable for direct
  links. Opening a release hash selects that card; `#releases` selects the newest.
  Switching cards stops an embedded release video and restores its cover. The
  current Google Play download link stays outside the carousel. Without JavaScript,
  all feature and release cards remain readable and carousel controls stay hidden.
- Sonacella 1.0.11 includes the sleep timer Short (`qIp5XpzqfZI`) with a local
  poster extracted from the approved final video. It uses the same click-to-play
  player and YouTube fallback link.
- Sonacella 1.0.9 includes the station QR import promo (`j-g4IMO2Xp0`) with
  a local poster extracted from the approved final video. It uses the same
  click-to-play behavior and YouTube fallback link as the other release videos.
- The Edge extension section links to the Windows x64 companion ZIP and its
  SHA-256 in this repository's GitHub Releases. The ZIP includes manual installation
  instructions and Google Drive setup. Keep its manual Edge installation distinct
  from Android app availability and Edge Add-ons.
- The video initially displays the local `assets/promo-poster.jpg` cover. `video.js`
  creates the YouTube player only after the visitor activates the cover. There is no
  player, video playback or YouTube request on page load. Without JavaScript, the
  cover opens the video on YouTube. Replacing the promotional video requires updating
  the `data-video` ID and the YouTube links in `index.html`. The release demo
  uses the same click-to-play behavior with a local portrait cover and a Shorts
  fallback link.

Preview locally with `python -m http.server 8765 --bind 127.0.0.1`.
