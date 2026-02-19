.PHONY: setup start stop start-proxy start-auth start-backend start-frontend seed clean

# Install all dependencies
setup:
	cd backend && uv sync
	cd database && uv sync
	cd frontend && npm install

# Start all services (run each in a separate terminal, or use make start-<service>)
start: start-proxy start-auth start-backend start-frontend

# Edge Proxy
start-proxy:
	podman run -d --name flagsmith-edge-proxy \
		-p 8080:8000 \
		-v ./edge-proxy-config.json:/app/config.json:Z \
		docker.io/flagsmith/edge-proxy:latest

stop-proxy:
	podman stop flagsmith-edge-proxy && podman rm flagsmith-edge-proxy

# Auth Service (port 8001)
start-auth:
	cd database && uv run uvicorn main:app --reload --port 8001

# Backend Service (port 8000)
start-backend:
	cd backend && uv run uvicorn app.main:app --reload --port 8000

# Frontend (port 5173)
start-frontend:
	cd frontend && npm run dev

# Register test users
seed:
	curl -s -X POST http://localhost:8001/auth/register \
		-H 'Content-Type: application/json' \
		-d '{"username":"beta_user","password":"password123","flagsmith_identifier":"beta_user","is_beta_tester":true}'
	@echo
	curl -s -X POST http://localhost:8001/auth/register \
		-H 'Content-Type: application/json' \
		-d '{"username":"normal_user","password":"password123","flagsmith_identifier":"normal_user","is_beta_tester":false}'
	@echo

# Remove generated files
clean:
	rm -f database/auth.db
	rm -rf backend/.venv database/.venv frontend/node_modules
