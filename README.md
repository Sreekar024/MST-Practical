# React Router Demo

A simple React application demonstrating basic React Router usage with navigation between Home and About pages.

## Project Structure

```
src/
├── pages/
│   ├── Home.jsx
│   └── About.jsx
├── App.jsx
└── main.jsx
index.html
package.json
vite.config.js
```

## Features

- **React 18** with functional components
- **React Router v6** for client-side routing
- **Vite** for fast development and optimized builds
- **Navigation links** to move between pages

## Installation

1. Clone the repository:
```bash
git clone <your-repository-url>
cd react-router-demo
```

2. Install dependencies:
```bash
npm install
```

## Running the Project

### Development Server
```bash
npm run dev
```
The application will open automatically at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Pages

- **Home** (`/`) - Welcome page with navigation instructions
- **About** (`/about`) - Information page demonstrating routing

## How It Works

### React Router Implementation

1. **BrowserRouter** - Wraps the entire app to enable routing
2. **Routes & Route** - Define which component renders for each path
3. **Link** - Provides navigation without full page reload
4. **URL-based Rendering** - Components render based on the current URL

### Key Components

- `main.jsx` - App entry point with BrowserRouter setup
- `App.jsx` - Navigation and route configuration
- `Home.jsx` - Home page component
- `About.jsx` - About page component

## Learning Outcomes

This project demonstrates:
- Functional React components
- React Router for single-page application (SPA) navigation
- Component-based architecture
- Client-side routing without full page reloads

## Author

Created for MST Practical Assignment

## License

MIT
