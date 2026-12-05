# Chem Novaa

Chem Novaa is a modern web application for showcasing and managing a comprehensive portfolio of chemical products, including detailed product descriptions, industry applications, and company information. The platform is designed for chemical trading, manufacturing, and distribution businesses, providing an intuitive interface for both customers and administrators.

---

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Core Components](#core-components)
- [Data Structure](#data-structure)
- [Versioning](#versioning)
- [Contact](#contact)

---

## Features

- **Product Listing & Filtering:**  
  Browse and filter products by industry, category, and subcategory with advanced search and pagination.

- **Product Details:**  
  View detailed product descriptions, properties, applications, packaging, and grade-specific information.

- **Quote Request:**  
  Request a quote for any product via a dynamic form, with email integration for notifications.

- **Company Information:**  
  Learn about Chem Novaa's values, manufacturing capabilities, certifications, and contact details.

- **Responsive Design:**  
  Fully responsive UI built with React and Tailwind CSS.

- **Version Display:**  
  App version is displayed in the footer, sourced from `version.txt`.

---

## Project Structure

```
chemnova-main/
├── public/
│   ├── main_logo.png
│   ├── vite.svg
│   └── assets/
│       ├── adhesive_material.jpg
│       ├── ...
│   └── certified_logos/
│       ├── ...
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── assets/
│   ├── component/
│   │   ├── AboutUs.jsx
│   │   ├── ContactUs.jsx
│   │   ├── footer.jsx
│   │   ├── GlobalBackground.jsx
│   │   ├── HomePage.jsx
│   │   ├── navbar.jsx
│   │   ├── Product.jsx
│   │   ├── Product-CardView.jsx
│   │   ├── Product-Discription.jsx
│   │   ├── product-context.jsx
│   │   └── ...
│   └── new_json_structure/
│       ├── upt_adhesive_material.json
│       ├── upt_amines_ketone.json
│       ├── ...
│       └── table_data.json
├── package.json
├── vite.config.js
├── version.txt
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16+ recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**
   ```sh
   git clone <repo-url>
   cd chemnova-main
   ```

2. **Install dependencies:**
   ```sh
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```sh
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser:**  
   Visit [http://localhost:5173](http://localhost:5173) (default Vite port).

---

## Available Scripts

- `npm run dev` — Start the development server.
- `npm run build` — Build the app for production.
- `npm run preview` — Preview the production build.

---

## Core Components

- **[`App.jsx`](src/App.jsx):**  
  Main app entry, sets up routing and layout.

- **[`main.jsx`](src/main.jsx):**  
  React root rendering and router setup.

- **[`navbar.jsx`](src/component/navbar.jsx):**  
  Responsive navigation bar with product dropdowns.

- **[`HomePage.jsx`](src/component/HomePage.jsx):**  
  Landing page with featured products and certifications.

- **[`Product.jsx`](src/component/Product.jsx):**  
  Product listing, filtering, and pagination.

- **[`Product-CardView.jsx`](src/component/Product-CardView.jsx):**  
  Card UI for individual products.

- **[`Product-Discription.jsx`](src/component/Product-Discription.jsx):**  
  Detailed product view with tabs for description, properties, and applications. Includes quote request form.

- **[`AboutUs.jsx`](src/component/AboutUs.jsx):**  
  Company overview, values, features, and manufacturing capabilities.

- **[`ContactUs.jsx`](src/component/ContactUs.jsx):**  
  Contact form with validation and email sending via EmailJS.

- **[`footer.jsx`](src/component/footer.jsx):**  
  Footer with company info, WhatsApp chat, and version display.

---

## Data Structure

- **Product Data:**  
  Located in `src/new_json_structure/`, each JSON file represents a product category or industry.

- **Table Data:**  
  `table_data.json` contains technical and category tables for modal display in the product listing.

- **Product Context:**  
  [`product-context.jsx`](src/component/product-context.jsx) provides React context for product selection and detail view.

---

## Versioning

- The app version is read from [`version.txt`](version.txt) and injected at build time via Vite's `define` config.
- The version is displayed in the footer for transparency.

---

## Contact

- **Address:** Vadodara, Gujarat, India
- **Phone:** +91-9512570143
- **Email:** info@chemnovaa.com, sales@chemnovaa.com
- **WhatsApp:** Integrated via footer button

---

## License

This project is proprietary and all rights are reserved by Chem Novaa, Inc.

---

## Acknowledgements

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev/)
- [EmailJS](https://www.emailjs.com/)

---

*App Code Version: Displayed in the footer, see [`version.txt`](version.txt)*