# Linux Odyssey — Deployment Architecture

## Local-First Deployment
The platform runs entirely on the user's machine. Two deployment modes are supported:

### 1. Docker Compose (Recommended)
Single command launch:
```bash
docker-compose up
```
- `nginx` reverse proxy serves the Next.js frontend and proxies `/api` to FastAPI.
- `backend` container runs FastAPI + SQLite.
- `frontend` container runs Next.js in production mode.
- All containers share a Docker network. No external ports exposed beyond `localhost:8080`.

### 2. Native Development
```bash
# Terminal 1
cd backend && uvicorn app.main:app --reload --port 8000

# Terminal 2
cd frontend && npm run dev -- --port 3000
```

## Docker Architecture
```yaml
# docker-compose.yml
services:
  frontend:
    build: ./frontend
    ports: ["3000:3000"]
    depends_on: [backend]
  backend:
    build: ./backend
    ports: ["8000:8000"]
    volumes:
      - odyssey_data:/app/data
  nginx:
    image: nginx:alpine
    ports: ["8080:80"]
    volumes:
      - ./docker/nginx/nginx.conf:/etc/nginx/nginx.conf
    depends_on: [frontend, backend]

volumes:
  odyssey_data:
```

## Nginx Configuration
```nginx
server {
    listen 80;
    server_name localhost;

    location / {
        proxy_pass http://frontend:3000;
    }

    location /api {
        proxy_pass http://backend:8000;
    }

    location /ws {
        proxy_pass http://backend:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

## Backend Dockerfile
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app/ ./app/
ENV DATABASE_URL=sqlite:///data/linux_odyssey.db
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Frontend Dockerfile
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json .
RUN npm ci
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## Data Persistence
- SQLite database stored in a Docker volume (`odyssey_data`).
- Simulator states, progress, and analytics survive container restarts.
- No external database required.

## Security Hardening
- Backend binds to `127.0.0.1` in native mode.
- JWT secret is randomly generated on first run and stored in `.env`.
- No CORS allowed from external origins.
- No server-side code execution — terminal is fully simulated.
