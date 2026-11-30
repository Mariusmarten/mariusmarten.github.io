# GeoScope project page (source)

React + Vite source for https://mariusmarten.github.io/geoscope/.

The built site is this folder's parent (`../`) and is what GitHub Pages serves. Images,
point clouds and the other media files (`paper/`, `gen/`, `*.svg`) live only
there, so nothing is duplicated.

```
cd geoscope/_src
npm install
npm run dev      # live preview, serves .. for the media files
npm run build    # rebuilds ../assets and ../index.html
```

Commit `geoscope/` (including `_src/`) after a rebuild. Jekyll ignores
`_src/` because its name starts with an underscore.

Paths to static files in the source are written relative (`./paper/...`), so
the page works from any folder.
