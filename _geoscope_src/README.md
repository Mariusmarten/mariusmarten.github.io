# GeoScope project page (source)

React + Vite source for https://mariusmarten.github.io/geoscope/.

The built site lives in `../geoscope/` and is what GitHub Pages serves. Images,
point clouds and the other static files (`paper/`, `gen/`, `*.svg`) live only
there, so nothing is duplicated.

```
cd _geoscope_src
npm install
npm run dev      # live preview, serves ../geoscope for the static files
npm run build    # rebuilds ../geoscope/assets and ../geoscope/index.html
```

Commit both `_geoscope_src/` and `geoscope/` after a rebuild. Jekyll ignores
this folder because its name starts with an underscore.

Paths to static files in the source are written relative (`./paper/...`), so
the page works from any folder.
