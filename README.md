# Chandan Kumar Sah, academic website

Source for my personal academic site, built as plain HTML, CSS and JavaScript with no build step.

## Structure

```
index.html            page content (hero, projects, about, publications, contact)
assets/css/style.css  all styles (light and dark mode, responsive)
assets/js/main.js     scroll reveal, publication filters, figure lightbox
assets/img/photo.jpg  profile photo
cv.pdf                CV (public copy, without the phone number)
sitemap.xml          search-engine file
.nojekyll             tells GitHub Pages to serve the files as they are
```

## Deploy on GitHub Pages

1. Create a public repository (the live site currently uses the name `cks_website`, served at https://cks0314.github.io/cks_website/). Naming it `cks0314.github.io` instead gives the cleaner root address https://cks0314.github.io/; if you switch, update the canonical, og:url and og:image tags in `index.html` and `sitemap.xml`.
2. Push the contents of this folder to the `main` branch.
3. In the repository, go to Settings → Pages, choose "Deploy from a branch", then `main` and `/ (root)`.
4. The site is served at https://cks0314.github.io within a couple of minutes.

To use a custom domain later, add it under Settings → Pages and create a `CNAME` file containing the domain.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Editing

- **Publications:** each paper is an `<article class="pr" data-k="...">` block in `index.html`. `data-k` is one of `journal`, `conference`, `preprint`, `chapter` and drives the filter buttons.
- **Projects:** each is an `<article class="proj">` block. Colours come from `--h1` and `--h2` in its `style` attribute.
- **Videos:** project videos are click-to-play and are not downloaded until clicked.
- **Media:** project videos and figures currently load from the individual project pages (for example `cks0314.github.io/dummy_page/static/...`). If those repositories are renamed or removed, the images here break. To make the site self-contained, copy the files into `assets/media/` and change the paths.
- **Photo:** replace `assets/img/photo.jpg`. The frame follows the image's own proportions, so the photo is not cropped.

## Before publishing

- Check the venue's policy on public project pages and anonymity for papers that are under review.
