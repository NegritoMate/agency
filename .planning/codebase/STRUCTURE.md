# Structure

```text
src/
├── assets/                  # Static assets (images, fonts, etc.)
├── components/              # Feature sections and core blocks
│   ├── ui/                  # Reusable low-level UI elements (e.g., HireButton)
│   ├── CapabilitiesSection.jsx
│   ├── Cube3D.jsx
│   ├── CustomCursor.jsx
│   ├── FooterSection.jsx
│   ├── HUD.jsx
│   ├── HeroSection.jsx
│   ├── ManifestoSection.jsx
│   └── WorksSection.jsx
├── App.jsx                  # Main application structure
├── index.css                # Global styles and Tailwind entry
└── main.jsx                 # React root render
```

- Section-based grouping is prominent, reflecting a portfolio/landing-page structure. 
- Large component files encapsulate complex layout variations and GSAP logic.
