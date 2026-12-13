# Let Kings Doom: website

## Run it
Unzip, then in this folder run `python3 -m http.server` and open http://localhost:8000
(opening index.html directly works for most things, but the Spotify/YouTube embeds may not).
To publish, upload the whole folder to any static host (Netlify, GitHub Pages, etc.).

## Add your files
- Covers: img/<release>/cover.jpg (square)
- Audio: audio/<release>/01.mp3, 02.mp3 ...
- Photos: img/gallery/ (portrait 4:5 looks best)
Names are case-sensitive on most hosts. A missing audio file plays a synth demo.

## Edit content
Everything is in SITE_DATA, inside index.html.

## Add a new album
1. Copy one object in `releases` and paste it first (the first one is the hero).
2. Give it a unique `id`, then set `title`, `cover`, `description` and `tracks`.
3. Set `theme`:
   - accent, accentSoft (translucent accent, used by the pattern)
   - surface (background), text, border
   - badgeText (text colour on accent fills), vibeTag (stamp word)
   - fontStyle: family, stretch ("62%" to "125%" with Archivo), weight, case
   - tracking (letter spacing), pattern: "guilloche", "scanlines" or "none"
4. Add its folders in img/ and audio/. For a new font, add it to the Google Fonts link.
5. Add photos to `gallery` with category "artwork", "studio" or "live".

## Other edits
- Links: replace `url: null` with the address.
- Videos: add { title: "Name", youtubeId: "the id after watch?v=" } to `videos`.
- Members: fill in `role` and `bio`.
