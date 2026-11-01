# Kin — The Family Operating System for Aging Parents

A lightweight, responsive promotional website built with HTML, CSS, and vanilla JavaScript. It uses a small Lucide icon CDN and Google Fonts; there is no build step or backend.

## Run locally

1. Open this folder in VS Code.
2. Open `index.html` in a browser, or use the VS Code **Live Server** extension and choose **Open with Live Server** for a local preview.

The site is static and can also be served by any basic local HTTP server.

## Publish on Netlify

1. Push this folder to a GitHub repository, or sign in to Netlify and drag the project folder into the manual deploy area.
2. For a Git-based deploy, choose the repository in Netlify. Leave the build command blank and set the publish directory to `.` (the repository root).
3. Deploy. No environment variables or build step are needed.

## Before launch

- In `js/script.js`, change `CONTACT_EMAIL` from `hello@yourkin.com` to the address that should receive inquiries. The form validates its fields and opens the visitor’s configured email application with a prefilled message; it does not transmit data to a server.
- Update the contact address and social destinations in the footer of `index.html`. Social links currently lead to the contact section as safe placeholders.
- Update the Open Graph site URL/image metadata if you add a production domain. `assets/images/kin-social.svg` provides a branded social preview image.
- The dashboard in the hero is an illustrative mockup, not a connected care product. The site does not provide medical integrations, emergency response, live notifications, payments, or caregiver bookings.

## Project structure

```
index.html
css/style.css
js/script.js
assets/icons/favicon.svg
assets/images/kin-social.svg
README.md
```

The logo is a text wordmark with a small CSS/SVG botanical mark. Colors use Kin’s warm cream, sage, terracotta, and brown palette.
