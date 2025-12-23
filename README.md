## Purpose
This webapp image is used as the target application for Playwright end-to-end tests.

## Quick start
Run the webapp via docker-compose:

```bash
docker-compose up -d webapp
```

The container image used by CI: `ghcr.io/alingbukang/webapp:latest`
The app listens on port `3000` and is available to tests at `http://localhost:3000`.

Health check
- Ready/health endpoint: `GET /` (update if your app uses a different path)

Sample API endpoints
- `GET /api/health` returns backend status and uptime.
- `GET /api/tasks` returns the current task list.
- `POST /api/tasks` accepts `{ "name": "Task name" }` and returns the created task.

## Minimal folder structure
```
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
│   └── .gitignore
├── Dockerfile
├── index.html
├── package.json
├── tsconfig.json
└── tsconfig.node.json
```

## Troubleshooting
- View logs: `docker-compose logs -f webapp`
- Rebuild image locally: `docker build -t ghcr.io/alingbukang/webapp:latest .`

(Kept minimal since this app is only used as a test target.)
