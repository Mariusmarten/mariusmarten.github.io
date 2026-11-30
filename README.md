# mariusmarten.github.io

Personal website of Marius Kästingschäfer: https://mariusmarten.github.io

A [Jekyll](https://jekyllrb.com) site served by GitHub Pages. There is no build step to run: push to `master` and GitHub builds it.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | Homepage: photo, bio, links and the "Highlighted Work" list |
| `_papers/` | One small file per paper (title, authors, venue, links, thumbnail). The homepage list is generated from these |
| `sshelf.md` | The one paper page (abstract and BibTeX), for the paper without a project page |
| `_layouts/` | `minimal.html` (page shell, styles, light/dark toggle) and `paper.html` |
| `assets/` | Profile photo, favicon and the thumbnails in `assets/pubs/` |
| `geoscope/`, `seed4d/`, `6imgto3d/` | Project pages, served as plain static files |
| `geoscope/_src/` | React/Vite source of the GeoScope page (see its README) |

## Adding a paper

1. Add a thumbnail (GIF or image) to `assets/pubs/`.
2. Copy a file in `_papers/` and edit it. Set `order` (1 is the top of the list) and a unique `key`.
3. Set `project:` to a project page path such as `/seed4d/`, or `detail:` to a paper page path.

A thumbnail and title link to the project page when there is one.

## Notes

- `*.mp4` files are git-ignored, so source videos stay out of the repo.
- Folders that start with an underscore are not published, so `_papers/`, `_layouts/` and `geoscope/_src/` never appear on the site.
