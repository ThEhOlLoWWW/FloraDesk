# 🌱 FloraDesk — Nursery Management Dashboard

FloraDesk is a responsive web application designed to simplify plant nursery management. It allows nursery managers to organize their inventory, monitor stock levels, track inventory statistics, and check current weather conditions for selected Moroccan cities.

The application is built with **Vanilla JavaScript, HTML5, and CSS3**, without using any JavaScript frameworks.

## ✨ Features

### 📊 Dashboard & Statistics

- Display the total number of plant references.
- Calculate the total quantity of plants in stock.
- Calculate the total financial value of the inventory in Moroccan Dirhams (DH).
- Display the number of plants with critical stock levels.
- Update statistics automatically whenever the inventory changes.

### 🌿 Plant Inventory Management

- Load the initial inventory from `plants.json`.
- Display plants dynamically in a responsive card grid.
- Add new plants through a validated form.
- Edit existing plant information.
- Delete plants with a confirmation step.
- Automatically display a **Critical Stock** badge when the quantity is 5 or less.

### 🔍 Search, Filtering & Sorting

- Search plants by common name or scientific name.
- Filter the inventory by plant category.
- Sort plants using multiple criteria:
  - Name (A–Z / Z–A).
  - Price (ascending / descending).
  - Quantity (ascending / descending).
- Display an appropriate empty state when no plants match the current search or filter.

### 🌤️ Weather Information

- Select a Moroccan city from the available list.
- Retrieve geographical coordinates using the Open-Meteo Geocoding API.
- Fetch current weather information using the Open-Meteo Forecast API.
- Display:
  - Current temperature.
  - Wind speed.
  - Precipitation.
  - A simple plant-care recommendation.
- Handle loading states and API errors with clear interface feedback.

### ✅ Form Validation

- Validate plant information using Regular Expressions (Regex).
- Provide real-time validation feedback.
- Validate required fields, quantities, prices, and optional image URLs.

## 🛠️ Technologies Used

| Technology      | Purpose                                             |
| --------------- | --------------------------------------------------- |
| HTML5           | Semantic page structure and forms                   |
| CSS3            | Responsive layout, styling, and animations          |
| JavaScript ES6+ | Application logic and DOM manipulation              |
| Fetch API       | Loading local JSON data and consuming external APIs |
| Open-Meteo API  | Geocoding and current weather information           |
| Git & GitHub    | Version control and project collaboration workflow  |

**JavaScript concepts and methods used:**

- ES Modules (`import` / `export`)
- `async` / `await`
- `try` / `catch`
- DOM manipulation and event listeners
- Array methods: `filter()`, `reduce()`, `find()`, and `sort()`
- Regular Expressions
- `crypto.randomUUID()`

## 📁 Project Structure

```text
FloraDesk/
├── assets/
│   └── images/
├── css/
│   └── style.css
├── js/
│   ├── api/
│   │   └── weatherApi.js
│   ├── data/
│   │   └── plantRepository.js
│   ├── features/
│   │   ├── filters.js
│   │   └── inventory.js
│   ├── state/
│   │   └── inventoryState.js
│   ├── ui/
│   │   ├── dashboardRenderer.js
│   │   ├── formHandler.js
│   │   ├── plantRenderer.js
│   │   └── weatherRenderer.js
│   └── main.js
├── .gitignore
├── index.html
├── plants.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

You only need:

- A modern web browser.
- Visual Studio Code (recommended).
- The Live Server extension for Visual Studio Code.

No package installation or API key is required.

### Installation

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd FloraDesk
   ```

3. Open the project in Visual Studio Code:

   ```bash
   code .
   ```

4. Launch the application using **Live Server**:
   - Open `index.html`.
   - Right-click inside the file.
   - Select **Open with Live Server**.

The application will open in your default browser.

> **Important:** Run the application through a local development server rather than opening `index.html` directly. The application uses JavaScript modules and Fetch API to load `plants.json`.

## 🌍 External APIs

FloraDesk uses the free Open-Meteo services:

- **Geocoding API:** Converts the selected city name into geographical coordinates.
- **Forecast API:** Retrieves current weather information using those coordinates.

No API key is required.

Documentation:

- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- [Open-Meteo Forecast API](https://open-meteo.com/en/docs)

## 📸 Screenshots

Add screenshots of the actual application interface in this section before publishing the repository.

Suggested screenshots:

- **Dashboard:** Statistics and weather widget.
- **Inventory:** Plant cards and stock information.
- **Plant Management:** Add/edit form and validation feedback.
- **Search & Filtering:** Search, category filtering, and sorting.

<!-- Replace the following examples with screenshots captured from the finished application. -->
<!-- ![FloraDesk Dashboard](assets/images/dashboard.png) -->
<!-- ![FloraDesk Inventory](assets/images/inventory.png) -->

## 📝 Notes

- The initial plant inventory is loaded from `plants.json`.
- Inventory modifications are managed in application memory.
- Changes are not persisted after a page reload.
- Weather information requires an internet connection.

## 👨‍💻 Project

**FloraDesk — Gestion de Pépinière & Smart Farming**

Developed as part of the YouCode training program.

**Year:** 2026–2027
