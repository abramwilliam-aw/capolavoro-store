# CAPOLAVORO — No Frame No Limits

Official streetwear & athletic apparel storefront for **CAPOLAVORO**, powered by a **Google Sheets CMS** so you can update products, prices, partitions, logo, and brand info anytime without touching code.

## Link Your Google Sheet (2 Minutes)
1. Create a new **Google Sheet** at [sheets.new](https://sheets.new).
2. Create 3 tabs named **exactly**:
   - `Brand` — import `spreadsheet-templates/Brand.csv`
   - `Partitions` — import `spreadsheet-templates/Partitions.csv`
   - `Products` — import `spreadsheet-templates/Products.csv`
3. Click **Share** → **General access** → **Anyone with the link** (**Viewer**).
4. Copy your Sheet ID from the URL (`https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit`) and paste it into `sheet-config.js` (`GOOGLE_SHEET_ID`).
   - You can also preview any sheet live without editing code by opening `?sheet=YOUR_SHEET_ID` in the URL!

## Features
- **Spreadsheet-Controlled CMS**: Edit brand name, tagline, logo URL, hero text, accent color, contact links, partitions (add/reorder/hide), and products/prices directly in Google Sheets.
- **Kinetic Moving Lines**: Infinite marquee banner, animated SVG hero energy lines, scroll-progress bar, moving section dividers, and laser-beam footer separator.
- **Interactive Storefront**: Color swatches, quick-view modal, live search, and slide-over shopping bag.
