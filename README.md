# Grand Lighting Electrical (KTN) Sdn Bhd
### Product Catalogue v2 · React · Image-first · WhatsApp CTA · Secure Admin

**Company:** Grand Lighting Electrical (KTN) Sdn Bhd  
**Address:** B-51, Lorong Padang Permai 40, Perumahan Padang Permai, Jalan Kuantan-Sungai Lembing, 25200 Kuantan, Pahang  
**Phone / WhatsApp:** 012-988 9593  
**SSM:** 202601002987

---

## 🚀 Quick Start

```bash
cd grand-lighting
npm install
npm start     # → http://localhost:3000
npm run build # → /build folder for deployment
```

---

## 🔐 Admin Panel

**URL:** `http://localhost:3000/admin`  
**Default Credentials:**
- Username: `admin`
- Password: `GrandLighting@2026`

> ⚠️ **Change credentials** in `src/context/AuthContext.jsx` before going live!

### Admin Features:
| Section | Actions |
|---|---|
| **Dashboard** | Stats overview, products per category chart |
| **Products** | Add/Edit/Delete — multi-image upload, spec text (3000 chars) + 3 spec images, 1–2 variations |
| **Categories** | Add/Edit/Delete — with category cover image |
| **Brands** | Add/Edit/Delete — with brand logo image |

Session persists until browser tab is closed (sessionStorage).

---

## ✨ New Features in v2

### Images Everywhere
- **Products** — up to 6 product photos, first is primary. Image gallery with zoom lightbox on detail page.
- **Categories** — upload a category cover photo (shown in Shop header + homepage tiles)
- **Brands** — upload brand logos (shown in homepage brands strip)

### Product Specifications
- Rich text field up to **3000 characters** — write full technical specs, features, certifications
- Up to **3 specification images** — dimension diagrams, certifications, exploded views

### Product Variations
- Each product supports **1–2 variations** (e.g. Colour, Size, Wattage)
- Customer selects options on the detail page
- Selected options are included in the **WhatsApp enquiry message automatically**

### Image Upload System
- Drag & drop or click to upload
- Base64 storage (no server needed for prototyping)
- Auto-preview, remove, and reorder

---

## 📁 Project Structure

```
src/
├── admin/
│   ├── Admin.jsx        ← Full CRUD panel (Products, Categories, Brands)
│   ├── AdminLogin.jsx   ← Secure login page
│   └── AdminRoute.jsx   ← Auth guard (shows login if not authenticated)
├── components/
│   ├── ImageUpload.jsx  ← SingleImageUpload + MultiImageUpload components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx  ← Image-based card with WhatsApp chat button
│   └── Toast.jsx
├── context/
│   ├── AuthContext.jsx  ← Admin authentication (sessionStorage)
│   └── StoreContext.jsx ← Products, categories, brands + full CRUD
├── hooks/
│   └── useImageUpload.js
├── pages/
│   ├── Home.jsx
│   ├── Shop.jsx         ← Category pills with avatar images
│   ├── ProductDetail.jsx ← Gallery + lightbox + variations selector
│   └── AboutContact.jsx
├── styles/globals.css
├── App.jsx
└── index.js
```

---

## 💾 Making Data Persistent

Currently data resets on page refresh. Three options:

### Option A — localStorage (simplest, no backend)
In `StoreContext.jsx`:
```js
// Load from localStorage
const saved = localStorage.getItem("gl-store-v2");
const initial = saved ? JSON.parse(saved) : { categories: INIT_CATEGORIES, ... };

// Add this useEffect inside StoreProvider
useEffect(() => {
  localStorage.setItem("gl-store-v2", JSON.stringify(state));
}, [state]);
```

### Option B — Firebase Firestore
```bash
npm install firebase
```
Replace reducer dispatches with Firestore read/write calls.

### Option C — Supabase (PostgreSQL)
```bash
npm install @supabase/supabase-js
```

---

## 🌐 Deployment

### Netlify (Free, Recommended)
```bash
npm run build
# Drag /build folder to netlify.com
```

### Vercel
```bash
npm i -g vercel && vercel
```

### Malaysian Hosting (Exabytes / Shinjiru)
Upload `/build` contents to `public_html`. Add `.htaccess`:
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QR,L]
```

---

## 📱 WhatsApp Number

Update `const WA = "60129889593"` in these files if number changes:
- `src/components/Navbar.jsx`
- `src/components/ProductCard.jsx`
- `src/pages/ProductDetail.jsx`
- `src/pages/AboutContact.jsx`
- `src/pages/Home.jsx`

---

© Grand Lighting Electrical (KTN) Sdn Bhd · SSM: 202601002987 · Kuantan, Pahang 🇲🇾
