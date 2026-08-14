# Swanky Customisation — Website Project (WEDE5020 PoE)

## Project Overview
This repository contains the Portfolio of Evidence (PoE) for WEDE5020: Website
Development. The target organisation is **Swanky Customisation**, a
hypothetical Johannesburg custom apparel studio offering screen printing,
embroidery, and DTF (direct-to-film) transfers. See
`WEDE5020_Two_Proposals_Swanky_PawsPurpose.docx` for the full project
proposal and references.

## Student Information
- **Full Name:** [Samukelo Mabogoane]
- **Student Number:** [10519169]
- **Group:** [Group 5]
- **Subject:** WEDE5020 – Website Development

## Website Goals and Objectives
- Showcase a gallery of past custom designs to build trust and inspire orders.
- Allow visitors to submit a design enquiry with reference images, garment
  type, and quantity.
- Build a professional online presence beyond social media.
- **KPIs:** 40+ design enquiries/month within 6 months; a 25% increase in
  traffic referred from social media; average session duration above 2
  minutes.

## Key Features and Functionality
- Fully responsive 5-page website (mobile-first)
- Bold streetwear-inspired design system (charcoal, electric yellow, hot pink)
- Client-side validated enquiry and contact forms (no back end)
- Reference-image file picker with filename preview on the enquiry form
- Embedded Google Map on the Contact page
- Semantic HTML5 structure with descriptive alt text on all images

## Timeline and Milestones
| Milestone | Weeks | Status |
|---|---|---|
| Part 1 – Planning & content gathering | 1–2 | Complete |
| Part 2 – CSS styling & responsive design | 3–5 | Upcoming |
| Part 3 – JavaScript functionality & SEO | 6–8 | Upcoming |

## Part 1 Details
Part 1 covers project initiation and planning:
- Two Website Project Proposals (Swanky Customisation and Paws & Purpose
  Animal Rescue — see `WEDE5020_Two_Proposals_Swanky_PawsPurpose.docx`)
- Content research and sourcing
- Sitemap and file/folder structure (below)
- Initial HTML structure for all 5 pages, with CSS and JS scaffolding

Part 2 and Part 3 will be added to this repository in future submissions/edits.

## Sitemap

```
Swanky Customisation
│
├── Home (index.html)
│     Hero, services summary, recent-work gallery, call to action
│
├── About Us (about.html)
│     History, mission & vision, team profiles
│
├── Services (services.html)
│     Screen Printing | Embroidery | DTF Transfers
│
├── Start a Design (enquiry.html)
│     Custom order form: technique, garment, quantity, design brief, reference image
│
└── Contact (contact.html)
      Address, trading hours, embedded map, contact form
```

## File and Folder Structure

```
swanky-customisation/
├── index.html
├── about.html
├── services.html
├── enquiry.html
├── contact.html
├── README.md
├── css_assets/
│   └── style.css
├── js_assets/
│   └── script.js
├── images/
│   ├── hero-apparel.svg          (placeholder — replace with licensed/original image)
│   ├── service-screenprint.svg   (placeholder — replace with licensed/original image)
│   ├── service-embroidery.svg    (placeholder — replace with licensed/original image)
│   ├── service-dtf.svg           (placeholder — replace with licensed/original image)
│   ├── gallery-1.svg             (placeholder — replace with licensed/original image)
│   ├── gallery-2.svg             (placeholder — replace with licensed/original image)
│   ├── gallery-3.svg             (placeholder — replace with licensed/original image)
│   └── about-team.svg            (placeholder — replace with licensed/original image)
└── private/
    └── (planning documents, wireframes, and research notes — not part of the live site)
```

> **To do:** swap the placeholder SVGs above for your own licensed/original
> product photography (keep the same filenames so you don't need to edit the
> HTML, or update the `src` attributes if you rename them), and list each
> image's licence/source in the References section below.

## Changelog
| Date | Change |
|---|---|
| 2026-08-13 | Initial commit: Part 1 — sitemap, file structure, and full HTML/CSS/JS scaffold created for all 5 pages, including custom-order enquiry form with file preview. |

## References
- Krug, S. (2014) *Don't Make Me Think, Revisited: A Common Sense Approach to
  Web Usability*. 3rd edn. Berkeley: New Riders.
- MDN Web Docs (2026) *HTML: HyperText Markup Language*. Available at:
  https://developer.mozilla.org/en-US/docs/Web/HTML (Accessed: 13 August 2026).
- W3Schools (2026) *JavaScript Form Validation*. Available at:
  https://www.w3schools.com/js/js_validation.asp (Accessed: 13 August 2026).
- Google Fonts (2026) *Anton* and *Inter*. Available at:
  https://fonts.google.com/ (Accessed: 13 August 2026).
- [Add your own product photo sources/licences here, if used.]
