# StackarifEcommerceHTML

A modern, minimalist **eCommerce template** built with **React 19 + Vite** — upgraded from the legacy Create React App stack to a current, fast toolchain while keeping the full template (25+ homepages, shop, product, blog, and account pages) intact.

![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2.16-764ABC?logo=redux&logoColor=white)

---

## 🚀 Quick Start

**Requirements:** Node.js 18 or later

```bash
# install dependencies
npm install

# start the development server (opens http://localhost:3000)
npm run dev

# production build
npm run build

# preview the production build
npm run preview
```

> `npm start` is an alias for `npm run dev`.

---

## ✨ What's Inside

- **25+ homepage variations** — fashion, kids, cosmetics, furniture, electronics, bookstore, plants, organic food, auto parts, cake shop, handmade, pet food, and more
- **Complete shop** — grid/list layouts, filters, sorting, pagination, quick view modal
- **Product pages** — tabbed, sticky, slider, and fixed-image variants
- **Blog pages** — standard, no-sidebar, and right-sidebar layouts with details view
- **Cart, wishlist, compare, and checkout** — fully wired with Redux state and localStorage persistence
- **Multilanguage support** — English, French, and German (header language switcher)
- **Multi-currency support** — live exchange-rate conversion in the header
- **Contact page** — Google Map embed, contact form, and social links

### Tech Stack

| Area       | Technology                                                        |
| ---------- | ----------------------------------------------------------------- |
| Framework  | React 19.3, React DOM 19.3                                        |
| Build tool | Vite 8 (`@vitejs/plugin-react`)                                   |
| Routing    | React Router 7 (54 routes, lazy-loaded pages)                     |
| State      | Redux Toolkit + React Redux 9, persisted to localStorage          |
| Styling    | Bootstrap 5.3 + React Bootstrap 2.10, Sass, Animate.css 4         |
| Sliders    | Swiper 14 (hero, product, brand, and category sliders)            |
| Media      | LightGallery 3, React Helmet Async (page titles/meta)             |
| Extras     | React CountUp, React Countdown, React Scroll, Axios, UUID         |

---

## 📁 Project Structure

```
StackarifEcommerceHTML/
├── index.html                  # Vite entry page
├── vite.config.js              # Vite config (aliases, JSX-in-.js fix, Sass)
├── public/
│   └── assets/img/             # Static images (banners, products, blog…)
└── src/
    ├── App.js                  # All 54 routes (React Router v7)
    ├── index.js                # App entry, Redux store, CSS imports
    ├── config/
    │   └── contact.js          # ← Single source for contact details
    ├── compat/                 # Shims for abandoned legacy packages
    ├── assets/scss/            # Template styles (Bootstrap + custom)
    ├── components/             # Header, footer, product, slider parts…
    ├── wrappers/               # Page sections composed from components
    ├── layouts/                # Page layouts (LayoutOne / Two / Three)
    ├── pages/                  # Route pages (home, shop, blog, other…)
    ├── redux/                  # Actions & reducers (cart, wishlist…)
    ├── data/                   # JSON demo data (products, sliders…)
    ├── helpers/                # Utilities (scroll-top, product helpers)
    └── translations/           # en / fr / de language files
```

### Notes for developers

- **Contact details live in one place:** edit [`src/config/contact.js`](src/config/contact.js) and the Contact page + mobile menu update everywhere.
- **JSX in `.js` files:** Vite 8 only enables JSX by extension, so `vite.config.js` includes a small pre-plugin (`stackarif-jsx-in-js`) that parses `src/**/*.js` as JSX — all original filenames/imports are preserved.
- **Legacy package shims:** abandoned packages (`react-id-swiper`, `react-meta-tags`, `react-breadcrumbs-dynamic`, `react-toast-notifications`, `react-lightgallery`, etc.) are aliased to local replacements in `src/compat/` with the same APIs, built on modern libraries (Swiper 14, Helmet Async, LightGallery 3…).
- **Sass deprecation warnings** from Bootstrap 5.3 internals are silenced in `vite.config.js` (`silenceDeprecations` + `quietDeps`).

---

## 📬 Contact

| | |
| --- | --- |
| 🌐 **Website** | [https://stackarif.vercel.app/](https://stackarif.vercel.app/) |
| 📧 **Email** | [arifhossain.mern@gmail.com](mailto:arifhossain.mern@gmail.com) |
| 📞 **Phone** | [+880 1749-827904](tel:+8801749827904) |
| 💬 **WhatsApp** | [+880 1749-827904](https://wa.me/8801749827904) |
| 📍 **Location** | Dhaka, Bangladesh — *remote, working worldwide* |

---

## 📄 License & Copyright

© 2027 [Stackarif](https://stackarif.vercel.app/). All rights reserved.
