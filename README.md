# Scentique — Shopify Theme

A luxury dark multi-brand perfume storefront theme for Shopify.

## How to Import into Shopify

1. **Zip this folder** — compress the entire `scentique-theme` folder into a `.zip` file
2. **Go to your Shopify Admin** → Online Store → Themes
3. Click **"Add theme"** → **"Upload zip file"**
4. Select your `scentique-theme.zip` and click **Upload**
5. Once uploaded, click **"Customize"** to configure the theme

## Setup Checklist

### Navigation
- Create a navigation menu called **"main-menu"** with links: Men, Women, Unisex, Brands, Gift Sets, About
- Create a navigation menu called **"brands-menu"** with each brand as a link to its collection

### Collections
Create the following collections in Shopify:
- `men` — Men's Fragrances
- `women` — Women's Fragrances
- `unisex` — Unisex Fragrances
- `gift-sets` — Gift Sets
- `oud` — Oud Collection
- One collection per brand (e.g. `lattafa`, `rasasi`, `afnan`, etc.)

### Product Metafields
For rich product detail pages, add these metafields under **Settings → Custom data → Products**:
- `custom.scent_notes` (Single line text) — e.g. "Oud · Vanilla · Sandalwood"
- `custom.concentration` (Single line text) — e.g. "EDP", "EDT", "Parfum"

### Pages
Create these pages in Shopify:
- **About** — Your brand story
- **Wholesale** — B2B info
- **FAQ** — Frequently asked questions
- **Contact** — Contact form

### Theme Settings
Under Customize → Theme Settings, you can adjust:
- Gold accent color
- Top bar message (shipping info)
- Footer description

## File Structure

```
scentique-theme/
├── assets/
│   ├── scentique.css       ← All styles
│   └── scentique.js        ← Cart, ATC, wishlist logic
├── config/
│   ├── settings_schema.json
│   └── settings_data.json
├── layout/
│   └── theme.liquid        ← Master layout
├── locales/
│   └── en.default.json
├── sections/
│   ├── topbar.liquid
│   ├── header.liquid
│   ├── hero.liquid
│   ├── featured-collection.liquid
│   ├── cart-drawer.liquid
│   └── footer.liquid
├── snippets/
│   └── product-card.liquid ← Reusable product card
└── templates/
    ├── index.liquid         ← Homepage
    ├── collection.liquid    ← Collection/category pages
    ├── product.liquid       ← Product detail page
    ├── cart.liquid          ← Cart page
    ├── search.liquid        ← Search results
    ├── page.liquid          ← Generic pages
    ├── 404.liquid
    └── customers/
        ├── login.liquid
        ├── register.liquid
        └── account.liquid
```

## Support
Built with the Shopify Liquid templating language. Compatible with Shopify 2.0.
