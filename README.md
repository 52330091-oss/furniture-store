# ModernHome – Furniture Store

A single-page e-commerce web application for browsing and purchasing furniture, built with React 19, React Router v7, and Bootstrap 5.

## Tech Stack

| Technology | Version |
|------------|---------|
| React | ^19.2.6 |
| React Router DOM | ^7.15.1 |
| Bootstrap | ^5.3.8 |
| Vite | ^8.0.12 |
| ESLint | ^10.3.0 |

## Features

- **Product Catalog** – Browse 6 furniture items in a responsive grid (1/2/3 columns).
- **Add to Cart** – One-click add; duplicates increment quantity.
- **Cart Management** – Adjust quantities (+/-), remove items, see running total.
- **Persistence** – Cart saved to `localStorage` across sessions.
- **Cart Badge** – Live item count in the navbar.
- **Routing** – Home, About, Contact, Cart pages (no page reloads).
- **Contact Form** – UI-only form with success feedback.
- **Responsive** – Adapts to mobile, tablet, and desktop viewports.
- **Empty State** – Friendly message when cart is empty.

## Project Structure

```
src/
├── main.jsx                  # Entry point (mounts App)
├── App.jsx                   # Root: cart state, routing, layout
├── App.css                   # Empty (unused)
├── index.css                 # Global body styles
├── data.js                   # Product catalog (6 items)
└── components/comp/
    ├── Navbar.jsx            # Navbar with cart badge
    ├── ProductList.jsx       # Product grid
    ├── ProductCard.jsx       # Product card
    ├── Cart.jsx              # Cart view
    ├── CartItem.jsx          # Cart line item
    ├── About.jsx             # About page
    ├── ContactUs.jsx         # Contact form
    └── Footer.jsx            # Site footer
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## Products

| # | Name | Price | Category |
|---|------|-------|----------|
| 1 | Nordic Lounge Chair | $1,299 | Chairs |
| 2 | Rustic Farmhouse Table | $2,499 | Tables |
| 3 | Cloud Modular Sofa | $3,899 | Sofas |
| 4 | Scandinavian Bookshelf | $899 | Shelving |
| 5 | Artisan Floor Lamp | $549 | Lighting |
| 6 | Mid-Century Desk | $1,799 | Tables |

## Color Palette

- **Primary** – `#4A6741` (sage green): navbar, footer, prices, buttons
- **Accent** – `#8B6914` (gold): category badges

## Dependencies

- `bootstrap` – UI framework
- `react` / `react-dom` – Core React libraries
- `react-router-dom` – Client-side routing

## Dev Dependencies

- `vite` / `@vitejs/plugin-react` – Build tool and React plugin
- `eslint` / plugins – Code linting
- `@types/react` / `@types/react-dom` – TypeScript type stubs (editor support only)
