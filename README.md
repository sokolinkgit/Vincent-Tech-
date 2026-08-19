# ⚡ Vincent Tech

A modern, responsive **tech gadget store website** — built with **HTML, CSS and vanilla JavaScript only** (no frameworks, no build step).

![Vincent Tech](assets/hero.jpg)

## ✨ Features

- **Gadget catalog** with prices in **Kenyan Shillings (KSh)** — laptops, phones, audio, wearables, displays, gaming & accessories
- **Search, category filters & sorting** (price ↑↓, top rated, name)
- **Shopping cart** — add/remove items, quantities, delivery fee & free delivery over KSh 50,000, persisted in `localStorage`
- **Product detail modal** — full specs, ratings, warranty, delivery & payment info
- **Lipa na M-Pesa / cash on delivery / card** messaging — built for the Kenyan market
- **Dark tech theme** with gradient accents, hover effects & scroll-reveal animations
- **Fully responsive** — mobile menu, adaptive grid, works on any screen

## 🚀 Run it

Just open `index.html` in a browser, or serve the folder:

```bash
# with Python
python3 -m http.server 8080
# then open http://localhost:8080
```

Or deploy on **GitHub Pages**: repo → Settings → Pages → deploy from `main` branch root.

## 📁 Structure

```
Vincent-Tech-/
├── index.html      # page structure
├── styles.css      # dark theme + responsive styles
├── script.js       # products data, filters, cart, modal, toasts
└── assets/         # product & hero images
```

## 🛠 Customize

All products live in the `PRODUCTS` array at the top of `script.js` — add, remove or edit gadgets (name, price in KSh, specs, image, badge) and the site updates itself. Prices are shown via `KSh` + `toLocaleString('en-KE')`.

---
*Made with 💙 in Thika, Kenya.*
