/**
 * CAPOLAVORO — Google Sheets CMS Configuration
 *
 * 1. Create a Google Sheet with 3 tabs named exactly:
 *    - Brand
 *    - Partitions
 *    - Products
 *    (Import the CSVs from /spreadsheet-templates/ into those 3 tabs!)
 *
 * 2. Click "Share" -> "General access" -> "Anyone with the link" (Viewer).
 *
 * 3. Copy the Sheet ID from the URL:
 *    https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit
 *    and paste it below!
 */
window.CAPO_SHEET_CONFIG = {
  GOOGLE_SHEET_ID: '', // <-- Paste your Google Sheet ID here
  TABS: {
    BRAND: 'Brand',
    PARTITIONS: 'Partitions',
    PRODUCTS: 'Products'
  }
};
