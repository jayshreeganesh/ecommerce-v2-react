# 🛒 ShopEase — React E-Commerce Application

A fully responsive, frontend e-commerce application built with React, Vite, and the Context API. This is "Version 2" of the ShopEase project, migrating from Vanilla JS to a modern component-based architecture.

## ✨ Features

- 🛍️ **24 Products** across 5 categories (Electronics, Clothing, Accessories, Home, Sports)
- 🔍 **Real-time Search & Filtering** using React State and `useMemo`
- 🏷️ **Category & Sorting** dynamically driving UI updates
- 🛒 **Global Shopping Cart** managed via Context API (persists via `localStorage`)
- ❤️ **Wishlist Functionality** synced globally across components
- 💳 **Checkout Flow** with controlled form inputs and validation
- 🚦 **Client-Side Routing** powered by `react-router-dom`
- 📱 **Fully Responsive** CSS Grid layout
- ⚡ **Lightning Fast** HMR and builds powered by Vite

## 🛠️ Tech Stack

- **React 18** (Functional Components, Hooks)
- **React Router v6** (SPA Navigation)
- **Context API** (Global State Management)
- **Vite** (Build Tool)
- **CSS3** (Custom Properties, Flexbox, Grid)

## 📂 Project Architecture

```
src/
├── assets/             # Static assets (images, icons)
├── components/         # Reusable UI (Navbar, Footer, ProductCard, CartSidebar)
├── context/            # Global State (ProductContext, CartContext)
├── data/               # Dummy JSON data (Products)
├── pages/              # Route views (Home, Products, Checkout, etc.)
├── App.jsx             # Router and Provider wrapping
├── index.css           # Global design system and styles
└── main.jsx            # React mounting point
```

## 🚀 Getting Started

To run this project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/jayshreeganesh/ecommerce-v2-react.git
   ```
2. **Navigate to the directory:**
   ```bash
   cd ecommerce-v2-react
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Start the development server:**
   ```bash
   npm run dev
   ```

## 🌐 Deployment Note

Since this app uses `react-router-dom` for client-side routing, deploying to GitHub Pages directly requires extra configuration (like using a HashRouter). For modern React apps, it is highly recommended to deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com) for instant, zero-config SPA routing!

---
**© 2026 ShopEase. Built with ❤️**
