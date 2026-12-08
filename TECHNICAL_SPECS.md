# Technical Specifications & Syntax Reference

This document details the front-end technologies, APIs, and patterns used across **Aurelia Bistro**, including **where** they are applied, **when** they execute, and **how** they are written.

---

## 1. HTML5 Specifications

| Feature / Spec | Where Used | When Applied / Purpose | Syntax Example |
| :--- | :--- | :--- | :--- |
| **Semantic Landmarks** | `index.html` (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`) | On initial DOM parse; improves accessibility and SEO structure. | `<main id="main-content"><section id="menu">...</section></main>` |
| **ARIA Attributes & Live Regions** | Nav toggle, tabs, order drawer, error spans, toast | Dynamically updated on user interaction for screen-reader feedback. | `<div class="menu-grid" id="menu-grid" aria-live="polite"></div>` |
| **Custom `data-*` Attributes** | Category tabs, diet chips, gallery figures, Add buttons | Read by JS event delegation on click to identify items or filters. | `<button data-category="starters">Starters</button>` |
| **Native Lazy Loading** | Story and Gallery `<img>` tags | Defers offscreen image network requests until the user scrolls near them. | `<img src="..." alt="..." loading="lazy" />` |
| **Form Controls & `novalidate`** | `#reservation-form`, `#newsletter-form` | Disables inconsistent browser popups so custom JS validation runs on submit. | `<form id="reservation-form" novalidate>` |

---

## 2. CSS3 Specifications

| Feature / Spec | Where Used | When Applied / Purpose | Syntax Example |
| :--- | :--- | :--- | :--- |
| **CSS Custom Properties (Variables)** | `:root` in `css/styles.css` | Centralized theming for colors, typography, spacing, and shadows. | `:root { --accent: #9c5221; } .btn-primary { background: var(--accent); }` |
| **CSS Grid Layout** | `.story-grid`, `.menu-grid`, `.gallery-grid`, `.footer-grid` | Two-dimensional responsive layout without external frameworks. | `grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));` |
| **Flexbox Layout** | `.header-inner`, `.dish-footer`, `.tray-item`, `.hero-cta` | One-dimensional alignment and spacing of UI controls. | `display: flex; align-items: center; justify-content: space-between;` |
| **Fluid Typography (`clamp()`)** | `.hero-title`, `.section-title`, `.section` padding | Scales font sizes smoothly between mobile and desktop viewports. | `font-size: clamp(2.1rem, 4vw, 3.1rem);` |
| **Glassmorphism (`backdrop-filter`)** | `.site-header.scrolled` | Applied when `window.scrollY > 40` for a frosted sticky header. | `backdrop-filter: blur(10px);` |
| **Responsive Media Queries** | Bottom of `css/styles.css` (`960px`, `760px`) | Collapses grids and enables the mobile navigation drawer on smaller screens. | `@media (max-width: 760px) { .menu-toggle { display: flex; } }` |

---

## 3. JavaScript (ES6+) Specifications

| Feature / Spec | Where Used | When Executed / Purpose | Syntax Example |
| :--- | :--- | :--- | :--- |
| **IIFE & Strict Mode** | `js/main.js` wrapper | Runs once on script load (`defer`); prevents global scope pollution. | `(() => { "use strict"; /* app code */ })();` |
| **Event Delegation** | `#category-tabs`, `#menu-grid`, `#tray-items` | Fires on click; handles dynamically rendered buttons with a single listener. | `menuGrid.addEventListener("click", (e) => { const btn = e.target.closest("[data-add]"); });` |
| **Array Higher-Order Methods** | `renderMenu()`, `renderTray()` | Executes whenever filters, search, or cart quantities change. | `const subtotal = state.tray.reduce((sum, i) => sum + i.price * i.qty, 0);` |
| **Template Literals** | Dynamic dish cards and cart rows | Generates structured HTML strings cleanly from JS objects. | `` `<h3 class="dish-name">${item.name}</h3>` `` |
| **Web Storage API (`localStorage`)** | `loadTray()`, `saveTray()` | Reads on page load; writes on every cart update to persist user selections. | `localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tray));` |
| **Intersection Observer API** | Scroll-reveal `.reveal` elements | Triggers asynchronously as sections enter the viewport (12% threshold). | `new IntersectionObserver((entries) => { ... }, { threshold: 0.12 });` |
| **Regular Expressions (RegExp)** | `validateReservation()`, newsletter submit | Runs on form submission to verify email and phone number formats. | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)` |
| **Keyboard Accessibility Events** | Global `keydown` listener & gallery items | Runs when lightbox, modal, or drawer is open (`Escape`, `ArrowLeft`, `ArrowRight`). | `if (e.key === "Escape") closeLightbox();` |
