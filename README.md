# ⚡ Naqqash Abbasi — Personal Systems & Software Portfolio

<div align="center">

```
   ███╗   ██╗ █████╗  ██████╗  ██████╗  █████╗  ███████╗██╗  ██╗
   ████╗  ██║██╔══██╗██╔═══██╗██╔═══██╗██╔══██╗██╔════╝██║  ██║
   ██╔██╗ ██║███████║██║   ██║██║   ██║███████║███████╗███████║
   ██║╚██╗██║██╔══██║██║▄▄ ██║██║▄▄ ██║██╔══██║╚════██║██╔══██║
   ██║ ╚████║██║  ██║╚██████╔╝╚██████╔╝██║  ██║███████║██║  ██║
   ╚═╝  ╚═══╝╚═╝  ╚═╝ ╚══▀▀═╝  ╚══▀▀═╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝
```

### **Developer & Systems Architect // Modern Engineering Portfolio**

[![Next.js](https://img.shields.io/badge/Next.js-16.3-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](#license)

[**Live Portfolio**](#-getting-started) • [**Featured Projects**](#-featured-projects) • [**Technical Architecture**](#-project-structure) • [**Contact**](#-contact--connect)

---

</div>

## 📌 Overview

This repository houses the source code for **Naqqash Abbasi's** personal developer portfolio—a high-performance, dark-themed, studio-grade web application built with **Next.js 16 (App Router + Turbopack)**, **React 19**, and **Tailwind CSS v4**.

Designed with a command-center aesthetic, the application combines smooth scroll micro-interactions, an interactive canvas mask reveal hero, telemetry HUD components, and dynamic project telemetry views to deliver a memorable user experience.

---

## ✨ Key Features & UX Highlights

- 🎭 **Cognition Hero Section**: Interactive canvas mask tracking with dual-layer portrait reveal, live cursor coordinates, and telemetry badges.
- 🎛️ **Project Work Index Command Center**: Split-panel layout with dynamic category filtering (*Desktop, Mobile, Web, Networking*) and real-time state synchronization.
- 📐 **Capabilities Matrix**: Dense grid highlighting core technical domains—Systems Architecture, Network Engineering, Web & Mobile Engineering, and Telemetry / IoT Systems.
- 📜 **Career & Engineering Journey**: Interactive timeline tracking academic milestones (BS Computer Science) and production software deployments.
- 🎯 **Interactive Micro-UX**: Custom glowing crosshair cursor tracker (`CustomCursor`), smooth scroll progress indicator (`ScrollProgress`), and scroll-triggered animations (`ScrollReveal`).
- 🎨 **Monochrome & Telemetry Styling**: Tailored color palette with deep obsidian (`#030304`), vibrant violet (`#7C3AED`), and typography driven by Google Fonts (`Instrument Sans` + `Fragment Mono`).

---

## 🛠️ Tech Stack & Technologies

| Category | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | [Next.js 16 (App Router)](https://nextjs.org/) | React Framework with Turbopack bundler & SSR/SSG static generation |
| **UI Library** | [React 19](https://react.dev/) | Component architecture with React Hooks (`useState`, `useMemo`, `useEffect`) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | Type-safe interfaces for project models, component props, and system states |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Modern utility-first CSS engine with custom glassmorphism and grid utilities |
| **Typography** | `Instrument Sans` & `Fragment Mono` | Google Fonts loaded via `next/font/google` with CSS variables |
| **Icons & Media** | Next.js `<Image />` + Custom SVG | Optimized responsive images with custom fallback error handling |

---

## 🚀 Featured Projects

The portfolio showcases selected real-world engineering projects defined in [`data/projects.ts`](./data/projects.ts):

| ID | Project Name | Category | Status | Tech Stack |
| :---: | :--- | :--- | :---: | :--- |
| **01** | **[NetVision](https://github.com/naqqash-max/NetVision)** | Desktop / Networking | `DESKTOP APP` | Python, FastAPI, React, TypeScript, PostgreSQL, Win32 |
| **02** | **[AquaPulse](https://github.com/naqqash-max/AquaPulse)** | Mobile / IoT Telemetry | `MOBILE APP` | React Native, TypeScript, Node.js, Firebase |
| **03** | **[EcoWatch](https://eco-watch-new.vercel.app/)** | Web / Analytics | `LIVE` | Next.js, React, TypeScript, Tailwind CSS, Vercel |
| **04** | **[Digital Mohallah](https://github.com/naqqash-max/Digital-Muhallah)** | Hybrid Suite | `MOBILE + WEB` | React, React Native, TypeScript, Firebase, Firestore |

---

## 📁 Project Structure

```text
portfolio/
├── app/                        # Next.js App Router Structure
│   ├── globals.css             # Global CSS tokens, scrollbar styling & animation keyframes
│   ├── layout.tsx              # Root HTML layout with Google Font variables & metadata
│   └── page.tsx                # Master page assembling portfolio sections
├── components/                 # Reusable UI & Section Components
│   ├── cognition-hero.tsx      # Interactive Hero with dual-layer mask reveal
│   ├── work-index.tsx          # Work Index section container & state manager
│   ├── project-explorer.tsx    # Left panel project list & category filter tabs
│   ├── project-detail.tsx      # Right panel active project deep-dive display
│   ├── about-section.tsx       # Developer bio, engineering profile & philosophy
│   ├── capabilities-section.tsx# Core skills matrix & technical capabilities breakdown
│   ├── journey-section.tsx     # Career, education & milestone timeline
│   ├── contact.tsx             # Terminal contact section with copy & social links
│   ├── custom-cursor.tsx       # Custom desktop crosshair cursor follower
│   ├── scroll-progress.tsx     # Top progress indicator bar
│   └── scroll-reveal.tsx       # IntersectionObserver scroll animation wrapper
├── data/
│   └── projects.ts             # Strongly-typed project entries & metadata array
├── public/                     # Static media & project screenshot assets
│   └── projects/               # High-res project interface preview images
├── next.config.ts              # Next.js configuration options
├── tsconfig.json               # TypeScript compiler config & path aliases (@/*)
└── package.json                # Project dependencies & build scripts
```

---

## 🚦 Getting Started

Follow these steps to run the portfolio locally on your machine:

### Prerequisites

Ensure you have **Node.js 18.x or higher** and `npm` installed:

```bash
node -v
npm -v
```

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/naqqash-max/portfolio.git
   cd portfolio
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [`http://localhost:3000`](http://localhost:3000) to view the live site.

---

## ⚙️ Available Scripts

In the project directory, you can run:

- `npm run dev` — Starts the development server using Next.js Turbopack.
- `npm run build` — Compiles TypeScript and creates an optimized static production build.
- `npm run start` — Starts the Next.js production server.
- `npm run lint` — Runs ESLint to check for code quality and linting errors.

---

## 🌐 Deployment

This portfolio is fully optimized for continuous deployment on **Vercel**:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your repository to **GitHub**.
2. Import the project into [Vercel](https://vercel.com).
3. Vercel automatically detects Next.js and deploys your site with global CDN edge caching.

---

## 📫 Contact & Connect

**Naqqash Abbasi** — *Developer & Systems Architect*

- 🐙 **GitHub:** [@naqqash-max](https://github.com/naqqash-max)
- 📧 **Email:** `contact.naqqash@proton.me`

---

<div align="center">

Designed & Engineered with ❤️ by **Naqqash Abbasi**

*© 2026 Naqqash Abbasi. All rights reserved.*

</div>
