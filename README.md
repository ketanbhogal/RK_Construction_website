# Kaloba Construction – Jamkhed (Website Project)

A modern, premium, fully responsive React + Vite + Tailwind CSS static website designed for heavy machinery, excavation, earth-moving, and rock blasting business, **Kaloba Construction** owned by **Rohit Karle** in Jamkhed, Maharashtra.

Designed & Developed by **Ketan Bhogal** (7558346874).

---

## 🛠️ Technology Stack
- **Frontend Core:** React 18 & Vite
- **Styling & Theme:** Tailwind CSS v3 (JCB Yellow, Charcoal, and Dark Gray)
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Persistence:** HTML5 LocalStorage for Owner Media Management

---

## 🌟 Premium Features
1. **JCB Yellow Theme:** Premium high-contrast layout, harmonious color palettes, dark modes, and rugged typography (`Outfit` & `Inter`).
2. **Fullscreen Autoplay Video Hero:** Loop sequence of excavators working at a construction site with instant action CTAs (Call, WhatsApp, Book).
3. **Animated Counters:** Interactive counting animation stats for experience years, government works, and project counters on scroll.
4. **Machinery Showcase:** Detailed catalog cards displaying full fleet (JCB, Poclain 210/350, Hyva, drilling tractors, hydraulic breakers) with active availability status and specs popups.
5. **Interactive Before/After Slider:** Custom draggable comparison slider of farm pond projects with smooth mouse and mobile touch listeners.
6. **18+ Animated Service Cards:** Fluid, responsive grid showing every capability filterable by category tags.
7. **Testimonials Slider:** Auto-sliding reviews with star indicators, customer locations, and custom controls.
8. **Responsive Map & Contact:** Dynamic booking inquiries form with direct WhatsApp redirection and embedded Google Maps interface.
9. **Owner Media Upload Panel (Administration Dashboard):**
   - Secure login gating (Username: `Rohit` | Password: `12345`).
   - Photos & videos manager: Add, edit details, set categories, date, location.
   - Converts files instantly to **Base64** strings for local persistence.
   - Dynamic real-time sync with live gallery without page reloads.

---

## 🚀 Running Locally

Follow these quick commands inside the terminal:

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Start Dev Server:**
   ```bash
   npm run dev
   ```

3. **Build Production Assets:**
   ```bash
   npm run build
   ```

---

## 📂 Project Structure
```
Kaloba-Construction/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # semi-transparent sticky navigation
│   │   ├── Hero.jsx            # autoplay video background + stats counters
│   │   ├── AboutOwner.jsx      # owner portrait and mission cards
│   │   ├── Machinery.jsx       # fleet showcase with specs modals
│   │   ├── Services.jsx        # 18 animated capability cards with filters
│   │   ├── ProjectSection.jsx  # project portfolio showcase
│   │   ├── Gallery.jsx         # filterable work lightbox media
│   │   ├── BeforeAfter.jsx     # draggable before/after comparison slider
│   │   ├── QualitySection.jsx  # quality standards and 5-step process timeline
│   │   ├── Reviews.jsx         # auto-sliding testimonials slider
│   │   ├── Contact.jsx         # office details, forms, map iframe
│   │   ├── Footer.jsx          # copyright + developer credits
│   │   └── FloatingButtons.jsx # call/whatsapp floating triggers
│   │
│   ├── data/
│   │   ├── machines.js         # fleet details
│   │   ├── services.js         # list of 18 specific services
│   │   └── reviews.js          # customer testimonials
│   │
│   ├── App.jsx                 # main layout and live states router
│   ├── main.jsx                # strict-mode index entry
│   └── index.css               # typography, scrollbars, and keyframes
│
├── index.html                  # SEO head metadata + preconnect tags
├── tailwind.config.js          # Custom theme configuration
├── postcss.config.js           # PostCSS bundler plugin loader
├── package.json                # scripts, dependencies
└── README.md                   # detailed setup guide
```
