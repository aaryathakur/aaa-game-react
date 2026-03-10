# ⚡ NEXUS PROTOCOL — AAA Game Landing Page

> A futuristic, cyberpunk-themed AAA game marketing website built with React + Vite, featuring GSAP animations, Three.js 3D effects, and a full cinematic UI.

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?style=for-the-badge&logo=greensock&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## 🎮 Live Preview

Open locally at `http://localhost:5174` after running `npm run dev`.

---

## ✨ Features

- 🎬 **Cinematic Loading Screen** — animated progress bar with glitch logo
- 🌌 **Three.js Starfield** — GPU-rendered rotating 3D star background
- 🌫️ **Canvas Particle System** — smoke blobs + glowing particles
- 🖱️ **Custom Neon Cursor** — dot + lagging ring with hover states
- ⚡ **GSAP ScrollTrigger Animations** — every section reveals on scroll
- 🧬 **Glitch Text Effect** — CSS multi-layer clip-path glitch
- 🃏 **Character Showcase** — animated stat bars per character
- 🔫 **Weapons Arsenal** — 6 weapons with per-weapon color theming
- 🌍 **World Section** — parallax background + animated fog
- ⏱️ **Live Countdown Timer** — ticking to launch date
- 📦 **Pre-Order CTA** — edition comparison cards + breathing glow button
- 📱 **Fully Responsive** — scales across desktop, tablet & mobile

---

## 🛠️ Tech Stack

| Technology | Role |
|---|---|
| React 18 + Vite | UI framework + dev server |
| GSAP + ScrollTrigger | All animations (entrance, scroll, loops) |
| Three.js | 3D starfield background |
| HTML5 Canvas API | Particle & smoke system |
| Tailwind CSS v4 | Utility styling + design tokens |
| Google Fonts | Orbitron, Rajdhani, Share Tech Mono |

---

## 📁 Project Structure

```
src/
├── main.jsx                    # React entry point
├── App.jsx                     # Root (noise overlay, cursor, Home)
├── index.css                   # Global CSS design system
├── animations/
│   └── scrollAnimations.js     # Reusable GSAP ScrollTrigger helpers
├── pages/
│   └── Home.jsx                # Page assembly + loading screen
└── components/
    ├── Navbar/Navbar.jsx
    ├── Hero/
    │   ├── Hero.jsx            # Hero section + mouse parallax
    │   ├── ParticleCanvas.jsx  # Canvas smoke & particles
    │   └── ThreeBackground.jsx # Three.js 3D starfield
    ├── Trailer/Trailer.jsx
    ├── Characters/Characters.jsx
    ├── Weapons/Weapons.jsx
    ├── World/World.jsx
    ├── Preorder/Preorder.jsx
    ├── CustomCursor.jsx
    └── Footer.jsx
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/aaryathakur/aaa-game-react.git
cd aaa-game-react

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📦 Dependencies

```json
{
  "gsap": "^3.x",
  "@gsap/react": "^2.x",
  "three": "^0.x",
  "@react-three/fiber": "^8.x",
  "@react-three/drei": "^9.x",
  "locomotive-scroll": "^4.x",
  "tailwindcss": "^4.x",
  "@tailwindcss/vite": "^4.x"
}
```

---

## 🎨 Design System

The entire visual language is defined in `src/index.css` using Tailwind v4 `@theme` tokens:

| Token | Value | Usage |
|---|---|---|
| `--color-neon-blue` | `#00d4ff` | Primary glow, borders, text |
| `--color-neon-purple` | `#bf00ff` | Accents, cursor hover |
| `--color-neon-orange` | `#ff6a00` | Blaze-X character, heat effects |
| `--color-dark-900` | `#030308` | Page background |
| `--font-display` | `Orbitron` | Headings & titles |
| `--font-body` | `Rajdhani` | Body text |
| `--font-mono` | `Share Tech Mono` | Labels & UI elements |

---

## 🧩 Sections

| Section | Key Feature |
|---|---|
| **Hero** | Glitch title, mouse parallax, floating character, Three.js bg |
| **Trailer** | Cinematic frame, pulsing play button, story text reveal |
| **Operatives** | 3 character cards, animated stat bars, stagger slide-in |
| **Arsenal** | 6 weapon cards, per-weapon color themes, stat badges |
| **World** | Parallax background, animated fog, zone cards |
| **Pre-Order** | Live countdown, edition comparison, breathing glow CTA |

---

## 🔧 Customization

### Change the game title/branding
Edit `src/components/Hero/Hero.jsx` and `src/components/Navbar/Navbar.jsx`.

### Change the launch date (countdown)
In `src/components/Preorder/Preorder.jsx`:
```js
const LAUNCH_DATE = new Date('2026-03-15T00:00:00').getTime();
```

### Add/edit characters
In `src/components/Characters/Characters.jsx`, edit the `characters` array.

### Add/edit weapons
In `src/components/Weapons/Weapons.jsx`, edit the `weapons` array.

---

## 📄 License

MIT — free to use, fork, and build upon.

---

<div align="center">
  <sub>Built with ⚡ by Aarya Thakur</sub>
</div>
