# FutureCity

A responsive future-city website built with Vite, EJS, and Sass, featuring light/dark themes, a Swiper banner, scroll animations, and a demo login page.

Version 2.0 - Rebuilt from plain HTML / CSS / JS into Vite + EJS + Sass, with shared EJS partials, a loop-generated SCSS utility system, and accessibility improvements.

**Live Demo:** https://kusogame68.github.io/FutureCity/

---

## Features

* **Single-Page Home:** Brand, services, products, news, tech support, and contact sections, with smooth in-page navigation.
* **Hero Banner:** Fade-in carousel with autoplay, pagination, and navigation, built with Swiper.
* **Scroll Animations:** Section entrance animations powered by AOS (desktop only).
* **Light / Dark Theme:** Follows the system preference by default; the user's choice is saved in `localStorage`.
* **Responsive Layout:** Custom 12-column grid and utility classes, with a collapsible menu on smaller screens.
* **Login Page:** Rain-on-glass background with rainyday.js, login / register tabs, debounced form validation, and a "remember me" option.
* **Toast Messages:** Login, register, and logout feedback shown with SweetAlert2.
* **BlurHash Placeholders:** Banner, tech, and login images show a blurred preview while loading, generated in `vite.config.js` with sharp and blurhash.
* **Skeleton Loading:** Product cards and the news block show a pulsing skeleton until their images load.
* **Accessibility:** Semantic HTML, ARIA on interactive controls, labeled error messages, and `prefers-reduced-motion` support.
* **Cookie Consent:** Accept / reject / settings banner; analytics only loads after the visitor opts in.

---

## Tech Stack

* **Vite**
* **EJS**
* **Sass**
* **Swiper**
* **AOS**
* **SweetAlert2**
* **rainyday.js**
* **Noto Sans TC**
* **BlurHash**

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/kusogame68/FutureCity.git
cd FutureCity
```

### 2. Prerequisites

* **Node.js 24.18.0**
* **pnpm**

This project uses [fnm](https://github.com/Schniz/fnm) to manage Node.js and [Corepack](https://github.com/nodejs/corepack) to provide the exact pnpm version.

#### One-time setup per machine

**1. Install fnm**

```bash
# Windows (PowerShell)
winget install Schniz.fnm

# macOS
brew install fnm

# Linux
curl -fsSL https://fnm.vercel.app/install | bash
```

**2. Let fnm switch Node.js automatically when you `cd` into the project**

Add one line to your shell profile, then restart the terminal:

```bash
# Windows (PowerShell)
fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression

# macOS
eval "$(fnm env --use-on-cd --shell zsh)"

# Linux
eval "$(fnm env --use-on-cd --shell bash)"
```

**3. Install Node.js and enable pnpm**

Run inside the project folder:

```bash
fnm i
corepack enable
```

### 3. Install Dependencies

```bash
pnpm ci
```

### 4. Run

```bash
pnpm run dev
```

The browser opens `pages/index.html` automatically.

---

## Project Structure

```
FutureCity/
├── assets/
│   ├── images/          # banner, product, tech, news, login, icon
│   │
│   ├── js/
│   │   ├── pages/       # entry per page: main / index / login
│   │   └── vendor/      # third-party scripts (rainyday.js)
│   │
│   └── scss/            # base / components / helper / layout / pages
│
├── layout/              # EJS partials: header, footer
│
├── pages/               # index.html, login.html
│
├── public/              # static files served as-is
│
├── .env.production
├── .gitattributes
├── .gitignore
├── .node-version
├── pnpm-workspace.yaml
├── vite.config.js
├── package.json
└── pnpm-lock.yaml
```

---

## Notes

* **No Bootstrap or jQuery:** This project intentionally avoids Bootstrap and jQuery, focusing on core HTML, Sass, and vanilla JavaScript to build a solid foundation.
* **Demo Login Only:** Accounts are stored in the browser's `localStorage`. There is no backend, so don't use a real password.
* **Animations on Desktop:** AOS animations are turned off on mobile devices.
