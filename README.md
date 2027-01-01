# Korevyn Destiny Levels
Use Node 24 and npm install, then npm run dev. Run npm test and node movement.cjs for routes and simulated double-click checks. npm run offline creates ./outputs/Destiny-Levels.html. npm run build generates dist for hosting.

Choose a floor and enter. Drag to turn, double-click to advance towards the pointer, or use WASD. Room buttons guide you through doorways. Return to the tower to switch floors.

Levels 1–6 use 01, 8–13 use 02 and 15–21 use 03. The full reference photo shows all outlines. Only the assigned apartment opens. Level 7 is a gym and 14 a function hall. Amenities, ground lobby, furnishings and surrounding views are illustrative. Home 01 uses a reduced 1.355 m dry-yard width. Verify dimensions against measured drawings.

## React frontend
The React shell and floor picker live in main.tsx. The JavaScript tour controller mounts once and coordinates the TypeScript Three.js renderer. Select Common bath or En suite and then View bathroom door after the walk finishes. Doors close behind you.

## Render
Use the extracted project at repository root. The included render.yaml describes a static site. Build with npm install --include=dev && npm run build and publish dist. The supplied dist is also deployable directly with a static host. No backend or secrets are required.

