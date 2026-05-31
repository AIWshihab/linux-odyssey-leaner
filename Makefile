.PHONY: dev build test clean seed

COMPOSE = docker compose -f docker/docker-compose.yml

dev:
	@echo "Starting development servers..."
	cd backend && uvicorn app.main:app --reload --port 8000 &
	cd frontend && npm run dev -- --port 3000

build:
	$(COMPOSE) build

up:
	$(COMPOSE) up -d

down:
	$(COMPOSE) down

test:
	cd backend && pytest

seed:
	cd backend && python -m app.utils.seed_data

clean:
	$(COMPOSE) down -v
	rm -rf frontend/.next
	rm -rf frontend/node_modules
