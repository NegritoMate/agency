# Conventions

- **Component Naming**: PascalCase for React component files (e.g., `CapabilitiesSection.jsx`).
- **File Extensions**: `.jsx` for React components and `.js` for configurations.
- **Styling**: Predominantly using Tailwind utility classes applied via `className`.
- **Imports**: Standard ES Module `import`/`export` semantics are enforced.
- **Animation Logic**: GSAP is utilized for complex scroll and timeline animations alongside Framer Motion for some reactive interactions and drag events.
- **UI Architecture**: UI logic is heavily embedded directly in component sections (e.g. `CapabilitiesSection.jsx`), making standalone re-usability scoped to root components.
