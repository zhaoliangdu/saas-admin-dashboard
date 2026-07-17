# SaaS Admin Dashboard

A modern, responsive admin dashboard built with React + TypeScript + Tailwind CSS v4 + Recharts.

> Built as a portfolio demo for freelance platforms (Upwork / Fiverr / Freelancer / 程序员客栈).

## Features

- **Dashboard** — 4 stat cards, revenue line chart, recent orders table
- **Products** — Product list with search, category filter, paginated table
- **Orders** — Tabbed order list (All / Pending / Shipped / Delivered) with action buttons
- **Analytics** — Monthly revenue bar chart, category pie chart, KPI cards
- **Settings** — Profile form, notification toggles, theme switch

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 |
| Charts | Recharts 2 |
| Icons | Lucide React |
| Font | Inter (Google Fonts) |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

Output goes to `dist/`.

## Screenshot

<!-- Add a screenshot here: npm run dev → open http://localhost:5173 → capture full page -->

## Project Structure

```
src/
├── components/
│   ├── Sidebar.tsx      # Responsive sidebar nav
│   ├── Header.tsx       # Top bar with search & notifications
│   └── StatCard.tsx     # Reusable stat card component
├── pages/
│   ├── Dashboard.tsx    # Overview with charts & recent orders
│   ├── Products.tsx     # Product management
│   ├── Orders.tsx       # Order management
│   ├── Analytics.tsx    # Data analysis with charts
│   └── Settings.tsx     # User settings
├── types/
│   └── index.ts         # TypeScript type definitions
├── App.tsx              # Root layout & routing
├── main.tsx             # Entry point
└── index.css            # Global styles (Tailwind)
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Dashboard | `/` | Revenue chart, stat cards, recent orders |
| Products | `/products` | Product table with search & filter |
| Orders | `/orders` | Order list with status tabs |
| Analytics | `/analytics` | Bar & pie charts, KPI overview |
| Settings | `/settings` | Profile form, notifications, theme |

## License

MIT
