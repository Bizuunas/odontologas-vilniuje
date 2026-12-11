# odontologas-vilniuje.lt

Website for a dental practice in Vilnius. Sixteen static pages, hand-coded in HTML5,
CSS3 and vanilla JavaScript — no framework, no build step.

**Live:** https://odontologas-vilniuje.lt

## What it does

- **Search visibility** — Schema.org `Dentist` structured data, canonical URLs,
  `sitemap.xml` and `robots.txt`.
- **Lead capture** — Google Ads conversion tracking with EUR-valued conversion events,
  so the practice can see what an enquiry actually costs. Enquiry form posts to Formspree,
  so there is no server to run and no patient data stored anywhere I control.
- **Multiple languages** — content is swapped at runtime by `js/translations.js` rather
  than duplicating sixteen pages per language.

## Layout

```
index.html, apieMus.html, paslaugos.html, kainos.html, …   16 pages
css/style.css          main stylesheet
js/script.js           navigation, form handling
js/translations.js     language strings
js/forms-config.js     form endpoint
img/                   images
.htaccess              redirects and caching
```

Open `index.html` in a browser; there is nothing to build.

## Image optimisation

The site originally shipped around 117 MB of images — several hero photos were 8–13 MB
straight off the camera, at up to 6000 px wide. They are now WebP, capped at 1920 px:

| | Before | After |
|---|---|---|
| 20 images | 116.8 MB | 3.6 MB |

A 96.9% reduction, with `loading="lazy"` added to every image below the fold.

## What I would do differently

- Sixteen pages share nearly the same structure. A template and a build step would
  remove most of the duplication — which is the approach I took on the next project.
- `js/translations.js` grew to around 200 KB because every page's strings load on every
  page. It should be split per page.
