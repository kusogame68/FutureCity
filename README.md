# FutureCity

A responsive future-city website built with Vite, EJS, Sass, and TypeScript, featuring light/dark themes, a Swiper banner, scroll animations, and a demo login page.

Version 2.0 - Rebuilt from plain HTML / CSS / JS into Vite + EJS + Sass + TypeScript, with shared EJS partials, a loop-generated SCSS utility system, ESLint and oxlint for code quality, Prettier for formatting, and accessibility improvements.

**Live Demo:** https://kusogame68.github.io/FutureCity/

---

## Features

- **Single-Page Home:** Brand, services, products, news, tech support, and contact sections, with smooth in-page navigation.
- **Hero Banner:** Fade-in carousel with autoplay, pagination, and navigation, built with Swiper.
- **Scroll Animations:** Section entrance animations powered by AOS (desktop only).
- **Light / Dark Theme:** Follows the system preference by default; the user's choice is saved in `localStorage`.
- **Responsive Layout:** Custom 12-column grid and utility classes, with a collapsible menu on smaller screens.
- **Login Page:** Rain-on-glass background with rainyday.js, login / register tabs, debounced form validation, and a "remember me" option.
- **Toast Messages:** Login, register, and logout feedback shown with SweetAlert2.
- **BlurHash Placeholders:** Banner, tech, and login images show a blurred preview while loading, generated in `vite.config.ts` with sharp and blurhash.
- **Skeleton Loading:** Product cards and the news block show a pulsing skeleton until their images load.
- **Accessibility:** Semantic HTML, ARIA on interactive controls, labeled error messages, and `prefers-reduced-motion` support.
- **Cookie Consent:** Accept / reject / settings banner; analytics only loads after the visitor opts in.

---

## Tech Stack

- **Swiper**
- **AOS**
- **SweetAlert2**
- **rainyday.js**
- **Noto Sans TC**
- **BlurHash**
- **TypeScript**
- **ESLint**
- **oxlint**
- **Prettier**
- **Vite**
- **EJS**
- **Sass**

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/kusogame68/FutureCity.git
cd FutureCity
```

### 2. Prerequisites

- **Node.js 24.18.0**
- **pnpm**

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
├── .vscode/
│   ├── extensions.json
│   └── settings.json
│
├── layout/
│   ├── footer.ejs
│   └── header.ejs
│
├── pages/
│   ├── index.html
│   └── login.html
│
├── public/
│   ├── favicon.svg
│   ├── futurecity.png
│   └── sitemap.xml
│
├── src/
│   ├── assets/          # banner, icon, login, news, product, tech
│   │
│   ├── modules/
│   │   ├── vendor/
│   │   │   └── rainyday.min.js
│   │   │
│   │   ├── aos.ts
│   │   ├── consent.ts
│   │   ├── footer.ts
│   │   ├── header.ts
│   │   ├── rain.ts
│   │   ├── skeleton.ts
│   │   ├── sweetalert.ts
│   │   ├── swiper.ts
│   │   └── verify.ts
│   │
│   ├── styles/          # base / components / helper / layout / pages
│   │   └── all.scss
│   │
│   ├── index.ts
│   ├── login.ts
│   └── main.ts
│
├── .editorconfig
├── .env.production
├── .gitattributes
├── .gitignore
├── .node-version
├── .oxlintrc.json
├── .prettierignore
├── .prettierrc.json
├── env.d.ts
├── eslint.config.ts
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## Notes

- **No Bootstrap or jQuery:** This project intentionally avoids Bootstrap and jQuery, focusing on core HTML, Sass, and vanilla TypeScript to build a solid foundation.
- **Demo Login Only:** Accounts are stored in the browser's `localStorage`. There is no backend, so don't use a real password.
- **Animations on Desktop:** AOS animations are turned off on mobile devices.
