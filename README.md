# Cannoner1

My personal homepage: **https://cannoner1.github.io**

A small personal index drawn in 1-bit: black ink on white paper, or white on black in dark mode. Tones come from dither patterns instead of grays, like an old monochrome screen.

## What's on it

- **Timeline.** An interactive chart of chapters, habits and personal bests since 2021. A little pixel me walks along it and goes to stand at whatever you point at. It blinks, puts up an umbrella when it is raining or snowing where I am, and dozes off at night.
- **Now.** What I'm learning, building and playing, plus the live weather where I am.
- **Sky.** The top of the front page shows the current weather in my city as pixel rain, drizzle, snow, fog, clouds, thunderstorms, or stars on a clear night. Data comes from [Open-Meteo](https://open-meteo.com/).
- **Reading and Chapters.** A bookshelf of Linux and kernel books, and where I've been. (The code also still supports an optional Kitchen page with a little cooking animation.)
- **Visitors.** A dot-matrix globe of where visitors come from, with a live visit counter.
- A pixel-art portrait, a dark mode switch, and support for reduced motion.

There is no build step and there are no dependencies: plain HTML, CSS and JavaScript. The fonts are served from the [`fonts`](fonts) folder, so the page never waits on a font service.

## Use it for your own site

You're welcome to use this as the starting point for your own homepage.

1. Fork this repo, or copy its files into your own `<username>.github.io` repo.
2. Replace my content with yours. Almost everything personal lives in [`data.js`](data.js):
   - `SITE`: your name, links, the Now box, the portrait, the little walker on the timeline, books and recipes.
   - `SITE.weather`: your city and its coordinates. Remove it to turn the sky off.
   - `SITE.occasions`: festivals and solar terms. On those days the Now box gets a "Today" line and the walker carries something (a dumpling on the winter solstice, a mooncake at Mid-Autumn). Lunar festivals move each year, so add next year's dates each December. Remove it to go without.
   - `SITE.visitors.endpoint`: leave this empty. The page then shows made-up sample data and sends nothing anywhere. (My counter runs on a separate Cloudflare Worker that isn't part of this repo.)
   - `LIFE`: the chapters, habits and personal bests on the timeline.

   Also update the page text in [`index.html`](index.html): the title, description, About page and links. Replace `og.png`, the picture shown when the site is shared (1200 × 630), and the address in its `og:image` tag.

3. Turn on GitHub Pages for the repo, serving from the root of `main`.

To try it locally, run any static file server, for example `python3 -m http.server`, then open http://localhost:8000.

To preview each kind of sky, add `?weather=` to the URL with one of: `rain`, `drizzle`, `heavy-rain`, `snow`, `heavy-snow`, `storm`, `fog`, `cloudy`, `overcast`, `clear-night`. The walker follows the preview too: an umbrella in rain or snow, and asleep after a few seconds of standing still under `clear-night`.

To preview a way of cooking on the Kitchen page, add `?cook=` with one of: `wok`, `pot`, `steamer`, `oven`, `dumplings`, `wontons`, for example `/?cook=oven#/kitchen`.

To preview a festival, add `?day=` with a date, for example `?day=2026-12-22` for the winter solstice.

## Credit

Design based on [xinrui-z.github.io](https://github.com/xinrui-z/xinrui-z.github.io) by Xinrui Zhou.

## License

The code is released under the [MIT License](LICENSE). Keep the copyright notice in your copy.

The fonts in [`fonts`](fonts) are not covered by the MIT License: IBM Plex Mono, Jersey 15, Pixelify Sans and Silkscreen are each under the SIL Open Font License, included as [`fonts/OFL.txt`](fonts/OFL.txt).

The personal content in this site (text, the details in `data.js`, and `og.png`) is not part of that license.
