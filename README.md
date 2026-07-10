# e-Drug-Delivery

A static website for an online drug distribution center, built as an individual assignment for **ICT 142‑3: Internet and Web Technologies** (Uva Wellassa University of Sri Lanka).

## 🌐 Live Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero introduction, features, how-it-works, featured medicines |
| About | `about.html` | Mission, values, milestones, team |
| Medicines | `medicines.html` | Full catalog with categories, filtering, and add-to-cart |
| Order | `order.html` | Cart review and delivery/checkout form |
| Contact | `contact.html` | Contact form, map, support info, FAQ |

## 🎨 Design

- **Palette:** Green, teal, cyan and soft blue, expressed through a glassmorphism (frosted-glass) visual style.
- **Signature element:** an animated ECG "pulse line" motif and capsule-shaped UI elements throughout, tying the visual language back to medicine and healthcare.
- **Typography:** Space Grotesk (display) + Inter (body), loaded from Google Fonts.

## 🛠 Technologies Used

- **HTML5** — semantic structure across 5 pages
- **CSS3** — custom properties, glassmorphism, CSS Grid/Flexbox, responsive breakpoints, keyframe animations
- **Vanilla JavaScript** — mobile navigation, scroll-reveal animations (IntersectionObserver), a persistent shopping cart (localStorage), medicine category filtering, and client-side form validation

No frameworks or build tools are required — this is a fully static site.

## 📁 Folder Structure

```
e-Drug-Delivery/
├── index.html
├── about.html
├── medicines.html
├── order.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── hero.jpg
└── README.md
```

## ▶️ Running Locally

No build step is needed. Either:

1. Open `index.html` directly in a browser, **or**
2. Serve the folder locally for the best experience (so relative paths behave exactly as they will on a host):
   ```bash
   python3 -m http.server 8000
   ```
   then visit `http://localhost:8000`.

## 📱 Responsive Design

The layout adapts across three breakpoints (desktop, tablet ≤980px, mobile ≤760px), including a collapsible hamburger navigation menu on smaller screens.

## ⚠️ Disclaimer

This is a student coursework project. Product names, prices, and content are illustrative and not affiliated with any real pharmacy or medicine supplier.
