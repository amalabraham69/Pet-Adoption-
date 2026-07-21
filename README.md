# 🐾 Furrytale — Mythic & Domestic Pet Adoption Sanctuary

> **Furrytale** is a premium, desktop-first pet adoption platform where real domestic animals and exotic pets live alongside whimsical, legendary companions. Built with **React**, **Vite**, and **Tailwind CSS**, the platform highlights rich storytelling, unique selling points (USPs) for every creature, scroll-triggered fade-in animations, and a soothing **Emerald Sanctuary & Soft Warm Cream** color scheme.

---

## 🎨 UI & Design Architecture

### 🌿 Emerald Sanctuary Color Palette (Departed from Orange)
- **Primary Accent (`#1A4D38`)**: Deep Forest Emerald Sanctuary Green for buttons, active pills, logos, and high-contrast accents.
- **Secondary Sage (`#E2EFE7`)**: Soft sage green tint for cards, category chips, and subtle badge backgrounds.
- **Background (`#FAF8F5`)**: Cozy soft warm cream background for an inviting, warm shelter aesthetic.
- **Typography (`#14281F`)**: Deep forest charcoal text providing high legibility and contrast.
- **Dark Mode Support (`#0E1A14`)**: Complete dark mode option with luminous mint accents (`#3DA174`).
- **Typography**: Google Fonts — **Fredoka** for playful headings and **Plus Jakarta Sans** for crisp body UI.

---

## ✨ Features & Website Capabilities

### 1. 📖 Enriched Pet Stories & Unique Selling Points (USPs)
- **50 Unique Companions**: Features 50 high-resolution pet profile images mapped across 5 tiers (`S`, `A`, `B`, `C`, `D`).
- **Unique Selling Points (USPs)**: Every pet card spotlights a catchy trait (e.g. *"Certified Warm Lap Heater & Flame-Retardant Cuddle Buddy"*, *"Whistles the Totoro Theme Song Flawlessly"*).
- **Heartwarming Backstories**: Detailed 2-3 sentence lore describing how each creature was rescued, their quirky habits, and favorite treats.
- **Full Pet Stats**: Displays age, gender, distance, weight, breed, personality tags, and Caretaker contact details.

### 2. 🌀 Scroll-Triggered Fade-In Animations
- **`ScrollFade` Wrapper (`src/components/ScrollFade.jsx`)**: Uses `IntersectionObserver` to trigger smooth scroll entrance animations (`fade-in-on-scroll is-visible`) for all sections and pet cards as the user scrolls down the page.
- **Legendary Card Shimmer (`legendary-glow`)**: Mythical S-Tier cards feature a subtle emerald/gold breathing glow animation.

### 3. 🔍 Live Multi-Criteria Search & Filter Engine
- **Instant Search Bar**: Filter all 50 pets by name, breed, story keywords, unique traits, or personality tags.
- **Species Category Pills**: Filter by `All`, `Legendary`, `Exotic`, `Dogs`, `Cats`, or `Small Pets & Birds`.
- **Rank Tier Selector**: Filter by S, A, B, C, or D tiers.
- **Favorites Filter**: Toggle saved pets with one click.

### 4. 🗂 Interactive Modals & Drawers
- **Pet Story Modal (`PetDetailModal.jsx`)**: Fullscreen detail view showing hero image gallery, full backstory, USP highlight, key stats, personality tags, caretaker contact phone link, and an **Adopt Now** call to action.
- **Adoption Application Modal (`AdoptModal.jsx`)**: Multi-step interactive application form capturing user details, home environment, and personal message, concluding with a confirmation screen.
- **Side-by-Side Comparison Drawer (`CompareDrawer.jsx`)**: Compare up to 3 selected pets simultaneously on key attributes (USP, age, weight, distance, breed).
- **Saved Favorites**: One-touch heart toggle on any pet card with instant counter in the top navigation bar.

---

## 📂 Project Structure

```
Pet_Adoption/
├── index.html                    # Root HTML with Google Fonts & SEO tags
├── package.json                  # React 18, Vite 6, Tailwind CSS, Lucide Icons
├── vite.config.js                # Vite build config with path aliases (@ -> src)
├── tailwind.config.js            # Tailwind CSS configuration with theme mapping
├── postcss.config.js             # PostCSS setup
├── README.md                     # Comprehensive project documentation
├── src/
│   ├── main.jsx                  # React application entry point
│   ├── App.jsx                   # Master layout, state management & hero section
│   ├── index.css                 # Global design system, theme variables & animations
│   ├── assets/
│   │   └── pets/                 # 50 high-resolution pet profile images
│   ├── data/
│   │   └── pets.js               # Enriched dataset containing stories, USPs, stats & caretaker info
│   └── components/
│       ├── ScrollFade.jsx        # IntersectionObserver scroll fade-in wrapper
│       ├── PetCard.jsx           # Reusable pet card component with USP & quick actions
│       ├── PetDetailModal.jsx    # Comprehensive story modal view
│       ├── AdoptModal.jsx        # Multi-step adoption application form
│       └── CompareDrawer.jsx     # Side-by-side companion comparison drawer
```

---

## 🛠 Local Setup & Running Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## 📋 Comprehensive Change Log

1. **Design System Transformation**:
   - Replaced all default orange colors with the custom **Emerald Sanctuary & Soft Cream** palette.
   - Applied OKLCH/Hex semantic variable tokens in `src/index.css`.

2. **Standalone React Architecture**:
   - Migrated code out of the subfolder into a standalone, lightweight React + Vite root application.

3. **Data Enrichment**:
   - Added unique stories, unique selling points (USPs), distance indicators, tags, and caretaker details to all 50 pets in `src/data/pets.js`.

4. **Animations & Micro-interactions**:
   - Implemented `ScrollFade.jsx` for scroll-triggered entrance transitions.
   - Added hover elevation on pet cards, heart toggles, compare selection, and dark mode toggling.
