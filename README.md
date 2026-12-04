# Thursday 3 December 2026 — The World in One Page

An entry for make.fun's **"Sum up 3 December's world news in one image"**
(news-image-20261203): one illustrated newspaper front page that sums up the
world news of Thursday 3 December 2026.

- 31 stories: 3 leads and 10 pictured stories, each with a drawn scene, a
  headline carrying its key number, named sources and a status chip, plus 18
  one-line briefs — every story dated to 3 December 2026 (see the page's own
  DATE CHECK strip).
- A real world map with the 13 pictured stories pinned at their coordinates.
- `index.html` is the page that draws the image; `entry.png` is its render at
  1024×1024; `main.ts` is the entry program.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.png`, byte for byte the image in the repository, on
every run.

## License

MIT — see [LICENSE](LICENSE).
