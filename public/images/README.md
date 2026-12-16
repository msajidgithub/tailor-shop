# Images

Current assets:

| File | Use |
|------|-----|
| `logo.jpg` | Header emblem (embroidery craft mark) |
| `banner.jpg` | Hero banner — Urdu «اصف ٹیلرز» (Asif Tailors) |

Site theme follows these assets: charcoal fabric, white stitch, steel silver (see `src/app/globals.css`).
| `logo.png` / `banner.png` | Previous assets (kept as backup) |
| `teal-ruffled-lattice-top.png` | Gallery item |
| `stitched-dori-peeng-suit.png` | Gallery item (dori peeng suit) |

## Add more gallery photos

1. Put files in this folder (prefer kebab-case names, e.g. `bridal-suit.jpg`)
2. Add an entry in `src/lib/content.ts` → `galleryItems`

Original uploads with spaces are kept; the site uses the kebab-case / short copies.
