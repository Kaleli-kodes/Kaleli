# Elijah Kaleli Muli — Personal Website

This project uses semantic HTML5, responsive CSS3, and minimal vanilla JavaScript.

## Run locally

Node.js is not currently required for this initial static build.

1. Open `index.html` in a browser.
2. For a local web-server experience, use the Live Server extension in VS Code
   or another static file server.

## Current structure

- `index.html` — complete first homepage implementation.
- `assets/css/styles.css` — shared responsive design-system styles.
- `assets/js/main.js` — responsive navigation, theme controls, and back-to-top behavior.
- `assets/images/` — supplied profile photo and service-related images.
- `apa-writers/` — separate Apa Writers microsite with its own styling and interactions.
- `robots.txt` — crawler instructions.
- `sitemap.xml` — initial site index.

## Implemented homepage sections

- Hero and professional introduction
- Professional profile
- Education, writing, and technology services
- Featured KODES development project
- Professional contact links
- Responsive navigation and footer
- Image-led hero featuring Elijah's supplied portrait
- Image cards for tutoring, writing, and technology

## Implemented supporting pages

- About
- Education and tutoring
- Writing and content services
- Technology and development
- Projects and portfolio
- Blog and insights
- Contact

Project filtering and blog search are implemented with vanilla JavaScript.
The contact form posts through FormSubmit to the verified email address supplied
for this project.
The personal site also includes a persistent light/dark theme switch, a WhatsApp
contact shortcut, a service feedback form, horizontal desktop navigation with a
mobile menu, profile photography, and structured metadata.

## Apa Writers microsite

The standalone Apa Writers landing page is published at
`https://kaleli-kodes.github.io/Kaleli/apa-writers/`. It includes searchable
service categories, links to the public Notion sample collections, a
mobile-friendly navigation menu, a Nairobi/Kajiado area map, and an inquiry form
with optional file attachments (10 MB combined limit). The form uses FormSubmit
and may require its email confirmation step before the first submission is
delivered. Submissions should not contain sensitive personal, student, or
patient records.

## Development status

Stage 1 planning through Stage 6 deployment preparation are complete. The
GitHub Pages URL is `https://kaleli-kodes.github.io/Kaleli/`. If a custom domain
is added later, replace the canonical URL, sitemap URLs, and robots sitemap URL
before redeploying.
