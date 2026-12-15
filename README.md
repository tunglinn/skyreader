# Skyreader

A weather app that teaches you to read the sky. It shows live forecasts from several models side by side, explains what the air above you is doing right now, has a practice game where you predict rain before looking, and includes an illustrated field guide to clouds and weather signs. It installs as a PWA and works offline.

The whole app is static files with no build step: `index.html` plus a service worker, a manifest, icons and the field-guide photos in `img/`.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Location and installing the app need `localhost` or HTTPS.

## Deploy (Cloudflare Pages)

Connect this repo in Cloudflare Pages with no build command and the output directory set to `/`. Or upload it directly:

```
npx wrangler pages deploy . --project-name skyreader
```

**After changing any file, bump `V` in `sw.js`.** Otherwise installed copies keep serving the old cached version.

## Data and credits

- Forecasts, geocoding and model grids: [Open-Meteo](https://open-meteo.com/) (CC BY 4.0). The free API is for non-commercial use.
- Map: [Leaflet](https://leafletjs.com/) with [OpenStreetMap](https://www.openstreetmap.org/copyright) tiles.
- Field-guide photos: Wikimedia Commons, under CC BY / CC BY-SA licences. Each is credited in the app with a link to its source page and licence (see `PHOTO` in `index.html`).
