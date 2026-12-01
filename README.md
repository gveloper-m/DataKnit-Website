# DataKnit website

Static marketing site for DataKnit (https://dataknit.online), served by GitHub Pages from the `main` branch root.

- English and Greek (toggle in the nav, `?lang=en|el` to force one)
- Plain HTML, CSS and JS with no build step
- GSAP + ScrollTrigger and Lenis for the scroll animation, all vendored in `vendor/`
- Fonts (Manrope, JetBrains Mono) are self-hosted in `fonts/`
- Honours `prefers-reduced-motion`: motion is skipped and all content shows statically

## Layout

| Path | Purpose |
| --- | --- |
| `index.html` | Page markup (English text, `data-i18n` keys) |
| `js/i18n.js` | English and Greek strings |
| `js/main.js` | Language switching, smooth scroll, scroll animations |
| `css/` | Styles and font faces |
| `CNAME` | Custom domain, keep it |

## Local preview

```
python3 -m http.server 8000
```

Then open http://localhost:8000.
