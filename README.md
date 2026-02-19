# flagsmith-POC

POC application for segment usage with Flagsmith in preparation for beta user testing an enterprise app.

## Architecture

```
React (Vite, port 5173) --> Auth Service (port 8001)    --> SQLite
                        --> Backend Service (port 8000)  --> Edge Proxy (port 8080) --> Flagsmith Cloud
```

| Service | Directory | Port | Description |
|---------|-----------|------|-------------|
| Frontend | `frontend/` | 5173 | React + TypeScript login and dashboard |
| Backend | `backend/` | 8000 | FastAPI — validates JWTs, queries Flagsmith Edge Proxy |
| Auth Service | `database/` | 8001 | FastAPI — user registration, login, JWT issuance |
| Edge Proxy | — | 8080 | Flagsmith Edge Proxy container (podman) |

## Prerequisites

- [UV](https://docs.astral.sh/uv/) (Python package manager)
- [Node.js](https://nodejs.org/) (v18+)
- [Podman](https://podman.io/) (or Docker)
- A [Flagsmith](https://flagsmith.com/) account with a project configured

## Flagsmith Setup

1. Create a feature flag called `beta_feature` — **disabled** by default
2. Create a segment called `beta_users` with rule: trait `beta_tester` equals `true`
3. On `beta_feature`, add a **segment override** for `beta_users` — toggle **enabled**

## Environment Configuration

Copy the example files and fill in your values:

```bash
cp backend/.env.example backend/.env
cp database/.env.example database/.env
cp edge-proxy-config.example.json edge-proxy-config.json
```

### `backend/.env`

| Variable | Description |
|----------|-------------|
| `CLIENT_SIDE_SDK` | Flagsmith client-side environment key |
| `SERVER_SIDE_SDK` | Flagsmith server-side environment key |
| `JWT_SECRET` | Shared secret for JWT validation (must match auth service) |
| `JWT_ALGORITHM` | JWT signing algorithm (default: `HS256`) |

### `database/.env`

| Variable | Description |
|----------|-------------|
| `JWT_SECRET` | Shared secret for JWT signing (must match backend) |
| `JWT_ALGORITHM` | JWT signing algorithm (default: `HS256`) |
| `JWT_EXPIRY_MINUTES` | Token expiry in minutes (default: `30`) |
| `DATABASE_URL` | SQLAlchemy database URL (default: `sqlite:///./auth.db`) |

### `edge-proxy-config.json`

Add your Flagsmith `server_side_key` and `client_side_key` to the `environment_key_pairs` array.

## Running Locally

### 1. Install dependencies

```bash
make setup
```

### 2. Start the Edge Proxy

```bash
make start-proxy
```

### 3. Start services

Run each in a separate terminal:

```bash
make start-auth
make start-backend
make start-frontend
```

### 4. Seed test users

```bash
make seed
```

This creates two users:
- `beta_user` / `password123` — has `beta_tester` trait, sees `beta_feature` enabled
- `normal_user` / `password123` — no beta trait, sees `beta_feature` disabled

### 5. Open the app

Navigate to http://localhost:5173 and log in with either user.

## Makefile Commands

| Command | Description |
|---------|-------------|
| `make setup` | Install all dependencies (UV + npm) |
| `make start-proxy` | Start the Flagsmith Edge Proxy container |
| `make stop-proxy` | Stop and remove the Edge Proxy container |
| `make start-auth` | Start the auth service on port 8001 |
| `make start-backend` | Start the backend service on port 8000 |
| `make start-frontend` | Start the Vite dev server on port 5173 |
| `make seed` | Register the two test users |
| `make clean` | Remove generated files (db, venvs, node_modules) |
