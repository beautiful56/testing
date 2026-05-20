# ✈️ Trimivi Tour and Travel — Premium Travel Website

> **"Explore The World, Create Memories"**

A complete, production-ready, premium responsive travel website for **Trimivi Tour and Travel**, built with modern web technologies. Inspired by luxury travel agency aesthetics.

---

## 🏢 Brand Identity

| Property | Value |
|----------|-------|
| **Company** | Trimivi Tour and Travel |
| **Tagline** | Explore The World, Create Memories |
| **Primary Color** | `#FF7A30` (Orange) |
| **Secondary Color** | `#0F172A` (Dark Navy) |
| **Fonts** | Playfair Display, Poppins, Inter |

---

## 🛠️ Tech Stack

- **HTML5** — Semantic, SEO-friendly markup
- **TailwindCSS** — Via CDN (play mode)
- **Vanilla JavaScript** (ES6+)
- **AOS.js** — Scroll animations
- **Swiper.js** — Testimonial carousel
- **GLightbox** — Gallery lightbox
- **Font Awesome 6** — Icons
- **Google Fonts** — Poppins + Playfair Display + Inter
- **i18next.js** — Multi-language (EN/ID/ZH)
- **Flatpickr.js** — Date picker
- **CountUp.js** — Animated counters

---

## 📁 Project Structure

```
trimivi-tour/
├── index.html              ← Home (all sections)
├── about.html              ← About Us
├── destinations.html       ← Destinations listing
├── tours.html              ← Tour packages list
├── tour-detail.html        ← Single tour detail
├── gallery.html            ← Photo gallery
├── blog.html               ← Blog listing
├── blog-detail.html        ← Blog post detail
├── testimonials.html       ← Testimonials page
├── faq.html                ← FAQ page
├── contact.html            ← Contact form + map
├── booking.html            ← Booking form
├── privacy-policy.html     ← Privacy Policy
├── terms.html              ← Terms & Conditions
├── 404.html                ← Custom 404
├── assets/
│   ├── css/
│   │   ├── style.css       ← Custom CSS
│   │   └── animations.css  ← Animation keyframes
│   ├── js/
│   │   ├── main.js         ← Core JS
│   │   ├── i18n.js         ← Multi-language
│   │   ├── popup.js        ← WhatsApp + IG popup
│   │   ├── booking.js      ← Booking form logic
│   │   └── gallery.js      ← Gallery filter + lightbox
│   └── data/
│       ├── tours.json       ← Tour packages
│       ├── destinations.json← Destinations
│       ├── testimonials.json← Testimonials
│       ├── blog.json        ← Blog posts
│       ├── faq.json         ← FAQ items
│       └── gallery.json     ← Gallery items
├── lang/
│   ├── en.json             ← English
│   ├── id.json             ← Indonesian
│   └── zh.json             ← Chinese Mandarin
├── vercel.json             ← Vercel deployment config
├── robots.txt              ← SEO robots
├── sitemap.xml             ← XML sitemap
└── README.md
```

---

## 🌐 Multi-Language

Supports 3 languages via i18next:
- 🇬🇧 **English** (en)
- 🇮🇩 **Indonesian** (id)
- 🇨🇳 **Chinese Mandarin** (zh)

Language preference is saved to `localStorage` and auto-detected from browser settings on first visit.

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push this project to a Git repository
2. Connect to [Vercel](https://vercel.com)
3. Deploy — no build step required!

```bash
# Or deploy via CLI
npm i -g vercel
cd trimivi-tour
vercel
```

### Netlify / Any Static Host

Simply upload the project folder. All paths are relative.

---

## 📱 Features

- ✅ Fully responsive (mobile-first)
- ✅ Dark mode toggle (persisted)
- ✅ Multi-language (3 languages, no reload)
- ✅ WhatsApp floating popup (auto-open 5s)
- ✅ Instagram floating popup with photo grid
- ✅ AOS scroll animations
- ✅ CountUp.js statistics
- ✅ Swiper.js testimonial carousel
- ✅ GLightbox gallery
- ✅ Flatpickr date picker
- ✅ Animated hamburger menu
- ✅ Sticky navbar with scroll effect
- ✅ Back to top button
- ✅ FAQ accordion
- ✅ Filter tabs (destinations, tours, gallery)
- ✅ SEO meta tags + Open Graph
- ✅ JSON-LD structured data
- ✅ Custom 404 page
- ✅ WhatsApp booking redirect

---

## 📝 Customization

| What | Where |
|------|-------|
| WhatsApp number | Search `628123456789` across JS files |
| Instagram handle | `popup.js` — `IG_HANDLE` variable |
| Email | Footer sections in all HTML files |
| Phone | Footer sections in all HTML files |
| Tour data | `assets/data/tours.json` |
| Destination data | `assets/data/destinations.json` |
| Colors | `assets/css/style.css` CSS variables |
| Translations | `lang/en.json`, `lang/id.json`, `lang/zh.json` |

---

## 📄 License

This project is for **Trimivi Tour and Travel**. All rights reserved.

---

Built with ❤️ for Trimivi Tour and Travel
