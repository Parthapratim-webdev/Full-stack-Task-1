# MainCrafts — Modern Responsive Startup Landing Page

A portfolio-grade, responsive SaaS landing page built for **MainCrafts** as part of the MainCrafts Full Stack Web Development Internship (Task 1). Designed with a dark-mode aesthetic, purple-blue gradient accents, smooth micro-interactions, and clean semantic HTML5, CSS3, and Vanilla JavaScript.

---

## Project Overview

**MainCrafts** is a fictional technology startup focused on transforming ideas into powerful digital experiences through web engineering, UI/UX design, digital transformation solutions, and strategic consulting.

This project demonstrates:
- Modern SaaS visual hierarchy and typography (`Manrope` + `Inter`)
- Mobile-first responsive CSS using Flexbox, CSS Grid, and CSS custom properties
- Accessible, interactive navigation with a Services dropdown and mobile drawer
- Performance-conscious animations (`IntersectionObserver` scroll reveals, GPU-friendly transforms, and `prefers-reduced-motion` support)

---

## Features

- **Sticky Frosted-Glass Header**: Transparent header that transitions smoothly to a blurred backdrop on scroll, paired with scroll-spy active navigation indicators.
- **Animated Services Dropdown & Mobile Drawer**: Interactive desktop dropdown (`Web Development`, `UI/UX Design`, `Digital Solutions`, `Consulting`) and a responsive mobile hamburger menu with an expandable Services accordion.
- **Hero Section**: Gradient-highlighted headline (*"Build Smarter with MainCrafts"*), dual CTAs, startup benchmark metrics, ambient floating orbs, and an interactive custom SVG product architecture visual.
- **Features Grid**: Four capability cards (*Fast Performance*, *Fully Responsive*, *Scalable Solutions*, *Modern Technology*) with cursor-follow spotlight hover effects.
- **Services Showcase**: Detailed service cards for *Web Development*, *UI/UX Design*, and *Digital Solutions*, plus a *Consulting* advisory banner linked directly from the navbar dropdown.
- **Interactive Contact Form**: Client-side validation with accessible status feedback and automatic service preselection from service CTAs.
- **Call-to-Action & Footer**: High-contrast gradient CTA banner, comprehensive footer with navigation, social icons, and accessible modals for *Privacy Policy* and *Terms & Conditions*.

---

## Technologies Used

- **HTML5** — Semantic structure (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) and SEO/Open Graph meta tags
- **CSS3** — Custom properties, Flexbox, CSS Grid, clamp-based fluid typography, and responsive breakpoints
- **JavaScript (Vanilla ES6+)** — Scroll spy, `IntersectionObserver` reveal animations, dropdown/drawer state, spotlight hover, and form validation
- **Google Fonts** — [Manrope](https://fonts.google.com/specimen/Manrope) & [Inter](https://fonts.google.com/specimen/Inter)
- **Font Awesome 6** — Crisp UI & social iconography
- **SVG Assets** — Custom geometric brand mark and hero workspace illustration

---

## Project Folder Structure

```text
maincrafts/
│
├── index.html                    # Semantic HTML5 landing page
├── style.css                     # Mobile-first CSS3 design system & responsive layout
├── script.js                     # Vanilla JS interactions, scroll spy & form validation
├── package.json                  # Optional zero-dependency dev server script (npm run dev)
├── README.md                     # Project documentation
│
└── assets/
    └── images/
        ├── logo-mark.svg         # Custom MainCrafts brand emblem
        └── hero-illustration.svg # Interactive SaaS architecture illustration
```

---

## How to Run Locally

Because this is a pure static frontend project with zero build steps or external dependencies, you can run it locally in seconds:

### Option 1: Using npm (Zero Dependencies)
```bash
npm run dev
```
Then open `http://localhost:5173` in your browser.

### Option 2: Open Directly
1. Clone or download the repository.
2. Open `index.html` directly in any modern browser.

### Option 3: Using Python
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080` in your browser.

---

## Screenshots

> Add screenshots of your live deployment here before submitting (e.g., Desktop `1440px`, Tablet `768px`, and Mobile `375px` views).

- **Desktop Hero & Features**: `assets/images/screenshot-desktop.png` *(optional)*
- **Mobile Responsive View**: `assets/images/screenshot-mobile.png` *(optional)*

---

## GitHub Pages Deployment

Follow these steps to publish the site live with **GitHub Pages**:

1. Initialize Git and push your project to a public GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "feat: build MainCrafts responsive landing page"
   git branch -M main
   git remote add origin https://github.com/<your-username>/maincrafts.git
   git push -u origin main
   ```
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select the **`main`** branch and **`/ (root)`** folder, then click **Save**.
5. Wait ~1 minute and refresh the Pages settings screen to access your live URL:
   `https://<your-username>.github.io/maincrafts/`

---

## License

Copyright &copy; 2025 MainCrafts. All Rights Reserved.
