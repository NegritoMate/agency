# Architecture

The application is a purely client-side React SPA (Single Page Application) initialized with Vite.
- **Entry Point**: `src/main.jsx` rendering `<App />`.
- **Application Core**: `src/App.jsx` handles core component layout assembly and global interactions/animations.
- **Component Design**: Feature-grouped section components rather than route-based views, meaning it works largely as a single long-scroll or multi-section landing page portfolio.
- **Styling Method**: Utility-first CSS using Tailwind CSS integrated via Vite, and a global `index.css` for customized and base structural logic (e.g., custom cursors, font families, base resets).
