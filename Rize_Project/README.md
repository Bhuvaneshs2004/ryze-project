# RYZE Website — React + Vite

A pixel-accurate recreation of ryzeworks.com built with React and Vite.

## Folder Structure

```
ryze-website/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root component (assembles all sections)
    ├── index.css             # Global styles + CSS variables + fonts
    ├── components/
    │   ├── Navbar.jsx        # Fixed top navigation bar
    │   └── Navbar.css
    └── sections/
        ├── Hero.jsx          # "DESIGN / DEVELOP & DELIVER" hero
        ├── Hero.css
        ├── WhatWeDo.jsx      # 3-column service cards grid
        ├── WhatWeDo.css
        ├── OurProjects.jsx   # Dropdown project detail + testimonials
        ├── OurProjects.css
        ├── LetsBuild.jsx     # Black section "Let's Build Your Project"
        ├── LetsBuild.css
        ├── Contact.jsx       # Contact form + info on black background
        ├── Contact.css
        ├── Footer.jsx        # RYZE logo + quick links + follow us
        └── Footer.css
    └── data/
        └── services.js       # All 10 service objects with full data
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Tech Stack
- React 18
- Vite 5
- CSS Modules (plain CSS per component)
- Google Fonts: Bebas Neue, DM Sans, Press Start 2P
