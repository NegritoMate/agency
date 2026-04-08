# Testing

Currently, there is no explicit automated testing suite (e.g., Jest, Vitest, Playwright, or Cypress) set up or configured within `package.json`.

Code quality checks are primarily handled by:
- **Linting**: ESLint 9 configured with React Hooks and React Refresh plugins.

**Recommendation**: Consider adding a testing library like Vitest for unit/integration testing on simple UI components, and potentially Playwright or Cypress for E2E testing given the application's heavy reliance on complex scroll-based and physics-based interactions.
