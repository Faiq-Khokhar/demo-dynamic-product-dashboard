# Dynamic Product Dashboard

A responsive React application featuring a 3-column layout with product filtering, cart management, and automatic discount functionality.

## Features

- **Responsive 3-column layout**: Filter panel, product grid, and cart summary
- **Product filtering**: Filter products by category
- **Cart management**: Add products to cart with quantity tracking
- **Automatic discount**: 10% discount applied when total is less than $500
- **Remove items**: Remove products from cart
- **Mobile responsive**: Optimized for both desktop and mobile devices

## Tech Stack

- React 18 (Functional components with hooks)
- Pure CSS (No external UI libraries)
- Roboto font family
- Theme color: #3c8dbc

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── App.js          # Main application component
├── index.js        # React entry point
└── index.css       # Global styles

public/
├── index.html      # HTML template
└── products.json   # Product data
```

## Business Logic

- Products are loaded from a static JSON file
- Cart automatically calculates subtotal and applies 10% discount if total < $500
- Real-time updates for all cart operations
- Category filtering with "All" option to show all products