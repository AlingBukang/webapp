
## Project Structure

webapp/
├── .github/
│   └── workflows/
│       └── test.yml
├── src/
│   ├── App.css
│   ├── App.tsx
│   ├── About.tsx
│   ├── Home.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite.config.ts
├── test/
│   ├── Dockerfile
│   ├── app.spec.ts
│   ├── docker-compose.yml
│   ├── playwright.config.ts
│   ├── package.json
│   ├── .gitignore
│   └── todo
├── Dockerfile
├── index.html
├── package.json
├── tsconfig.json
└── tsconfig.node.json

This structure segregates source code, configurations, tests, and deployment scripts, ensuring maintainability and scalability.

### Key Configuration Files

- `tsconfig.json`: TypeScript configuration for the project.
- `tsconfig.node.json`: TypeScript configuration for Node.js projects.
- `vite.config.ts`: Vite configuration for the project.
- `playwright.config.ts`: Playwright configuration for the project.
- `docker-compose.yml`: Docker Compose configuration for the project.
- `Dockerfile`: Dockerfile for the project.

#### Vite Configuration (vite.config.ts)
Path: webapp/src/vite.config.ts

Plugins: Integrates React support using @vitejs/plugin-react.
Server Configuration:
Port: Runs the dev server on port 3000.
Open: Automatically opens the browser upon starting the dev server.
Module Resolution:
Alias @: Simplifies imports by allowing @/ to reference the src directory.
Build Configuration:
outDir: Specifies the output directory for the build.
sourcemap: Generates source maps for easier debugging.

#### TypeScript Configuration (tsconfig.json & tsconfig.node.json)
Path: webapp/tsconfig.json
Path: webapp/tsconfig.node.json

- **`tsconfig.json`:**
Compiler Options:
Target & Module: Uses ES2020 and ESNext modules suitable for modern browsers and bundlers like Vite.
Lib: Includes necessary libraries for DOM and ES features.
Strict Mode: Enforces strict type-checking options for better code quality.
Path Aliases: Mirrors the alias defined in vite.config.ts for seamless imports.
Include: Specifies the src directory for TypeScript to analyze.
References: Links to tsconfig.node.json for project references, aiding in faster builds and better project structuring.

- **`tsconfig.node.json`:**
Tailored for Node.js-specific configurations, primarily for the Vite config file.


## Application Entry Points

- **`src/main.tsx`:**
Entry point for the React application.
Imports the App component and renders it within the BrowserRouter.

Imports:
React & ReactDOM: Core React libraries.
BrowserRouter: Enables client-side routing via React Router.
App: The root component of your application.
CSS: Global styles.
Rendering:
createRoot: Initializes the React application, targeting the DOM element with id="root".
React.StrictMode: Activates additional checks and warnings for its descendants.
BrowserRouter: Wraps the application to provide routing capabilities.

- **`src/App.tsx`:**
Imports:
React Router Components: Routes, Route, and Link for defining navigation and routing.
Home & About Components: Represent different pages/subpages.
Structure:
Navigation (<nav>): Contains links to navigate between Home and About pages.
Routes (<Routes>): Defines the mapping between URL paths and their corresponding components.

##Routing with React Router
React Router is integrated into thr application to handle client-side routing, allowing seamless navigation without full page reloads.

Setting Up Routes
In App.tsx, the <Routes> component wraps individual <Route> elements that define the path-component mapping.
"/" Path: Renders the Home component.
"/about" Path: Renders the About component.

## Navigating Programmatically
Within the components (Home.tsx and About.tsx), we utilize the useNavigate hook from React Router to programmatically navigate between routes.

useNavigate: Hook that returns a navigation function to programmatically change routes.
Buttons: Trigger navigation to respective routes when clicked.

## GitHub Actions Workflows
Integration Tests (.github/workflows/test.yml)

Triggers:
Pull Requests: Runs on PRs targeting the main branch.
Manual Triggers: Allows manual workflow execution via workflow_dispatch.

Jobs:

Build:
Checks out the code.
Logs into GitHub Container Registry (GHCR).
Builds and pushes the Docker image tagged with the commit SHA.

Smoke-Test:
Depends on the build job.
Uses Playwright's Docker image for testing.
Sets up the webapp service using the built Docker image.
Checks out the E2E test repository.
Installs test dependencies and waits for the webapp to be ready.
Runs smoke tests tagged with @smoke.
Uploads test reports as artifacts.

Full-Test:
Depends on the successful completion of smoke-test.
Runs a comprehensive test suite using Playwright.
Uploads detailed test reports as artifacts only if tests pass.