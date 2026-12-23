# Images

Current assets:

| File | Use |
|------|-----|
| `logo.jpg` | Header emblem |
| `banner.jpg` | Hero banner |
| `gallery/` | Customer gallery (wedding, party, everyday) — kebab-case copies |
| `wedding/`, `party/`, `reqular/` | Original uploads from the shop |
| `logo.png` / `banner.png` | Previous brand backups |
| `teal-ruffled-lattice-top.png` / `stitched-dori-peeng-suit.png` | Earlier gallery photos (kept, not on homepage) |

## Add more gallery photos

1. Put files in `wedding/`, `party/`, or `reqular/`
2. Copy a clean kebab-case file into `gallery/`
3. Add an entry in `src/lib/content.ts` → `galleryItems`
