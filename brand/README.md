# Margin brand files

The logo, app icons and artwork. The current files are placeholders drawn in code in the banknote style.
To swap in new art, keep the same file names and sizes, and the app picks them up with no code changes.

| File | Size | Where it shows |
|---|---|---|
| `brand/logo-mark.png` | 256 x 256, transparent | Top of the home screen, next to the word Margin (light and dark mode, so the mark carries its own green disc) |
| `icons/apple-touch-icon.png` | 180 x 180, no transparency | iPhone and iPad home screen |
| `icons/icon-192.png` | 192 x 192 | Android home screen |
| `icons/icon-512.png` | 512 x 512 | Android install screen and splash |
| `icons/icon-maskable-512.png` | 512 x 512, art inside the middle 80% | Android icon shapes (circle, squircle) |
| `icons/favicon-32.png` | 32 x 32 | Browser tab |
| `icons/favicon.svg` | vector | Browser tab (sharp at any size) |

Sources for the placeholders: `brand/icon-source.svg`, `brand/icon-maskable-source.svg` and `brand/logo-mark.svg`.

Rules for the icon: the art fills the whole square with square corners (phones round them), no words or fine text,
bold lines that still read at 60 px. Don't copy real currency: no portraits, real denominations, money symbols or government seals.

Planned artwork, not wired in yet: `art/home-hero.webp` (1440 x 960) for the top of the home screen, and
`art/banner-econ.webp` and `art/banner-fin.webp` (1440 x 600) for the subject pages.

Phones only show a new icon after the app is removed from the home screen and added again.
