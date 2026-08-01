# Al Magd Agricultural Exports — Website

Premium B2B static website for an Egyptian agricultural export company.

## Stack

- HTML5
- CSS3 (modular files with CSS variables)
- Vanilla JavaScript (ES modules)
- No build step or npm required

## Features

- 11 sections: Hero, About, Products, Why Choose Us, Quality, Process, Gallery, Export Map, Testimonials, FAQ, Contact
- English / Arabic with RTL support
- Dark mode
- Quote request modal
- Product search
- Gallery lightbox
- Testimonials carousel
- Interactive export map
- Contact form validation (client-side)
- WhatsApp floating button
- Cookie consent banner
- SEO meta tags and JSON-LD

## Local Preview

ES modules require a local server (not `file://`):

```bash
npx serve .
```

Then open `http://localhost:3000`

## Deployment

Upload the entire folder to any static host:

- Netlify / Cloudflare Pages
- GitHub Pages
- cPanel / shared hosting

## Customization

| Content | File |
|---------|------|
| English copy | `lang/en.json` |
| Arabic copy | `lang/ar.json` |
| Products | `js/data/products.js` |
| Export map countries | `js/data/export-map.js` |
| FAQ items | `js/data/faq.js` |
| Gallery images | `js/data/testimonials.js` |
| Brand colors | `css/variables.css` |
| PDF downloads | `assets/downloads/` |

## Contact Placeholders

Update phone/email/WhatsApp in:

- `index.html` (contact section, WhatsApp links)
- `js/form-validation.js` (WhatsApp message links)
