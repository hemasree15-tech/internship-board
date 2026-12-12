# Responsive Internship Board

An accessible, responsive internship listing page built with plain HTML, CSS and JavaScript (no framework).

**Live preview:** <PASTE YOUR GITHUB PAGES URL HERE>

## Features
- Reusable card rendering from a data array (`data.js`)
- Search by title, company or skill
- Domain and work-mode filters
- Empty state and error state (preview with `?error=1`)
- Keyboard support: skip link, `/` focuses search, `Esc` clears search, visible focus rings
- Labelled form controls, `aria-live` result count, semantic HTML
- Responsive layout: 1 column (mobile), 2 (tablet), 3 (desktop)

## Run locally
Open `index.html` in a browser. No build step.

## Screenshots
| Desktop | Tablet | Mobile |
|---|---|---|
| ![desktop](screenshots/desktop.png) | ![tablet](screenshots/tablet.png) | ![mobile](screenshots/mobile.png) |
| Empty state | Error state | |
| ![empty](screenshots/empty.png) | ![error](screenshots/error.png) | |

## Structure
- `index.html`: page structure
- `style.css`: styles and breakpoints
- `data.js`: sample (fictional) internships
- `app.js`: rendering, filtering, states, keyboard handling
