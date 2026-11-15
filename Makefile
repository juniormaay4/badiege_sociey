# Commandes courantes du projet Badiege Society
# Usage : make <cible>

.PHONY: help env up down logs build migrate makemigrations seed superuser test test-back lint-front shell stripe

help: ## Affiche cette aide
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-16s %s\n", $$1, $$2}'

env: ## Crée .env à partir de .env.example (s'il n'existe pas)
	@test -f .env || cp .env.example .env && echo ".env prêt"

build: ## Construit les images Docker
	docker compose build

up: ## Démarre db, backend et frontend
	docker compose up -d

down: ## Arrête les conteneurs
	docker compose down

logs: ## Affiche les journaux en continu
	docker compose logs -f

migrate: ## Applique les migrations
	docker compose exec backend python manage.py migrate

makemigrations: ## Génère les migrations
	docker compose exec backend python manage.py makemigrations

seed: ## Charge les données de départ (idempotent)
	docker compose exec backend python manage.py seed_demo

superuser: ## Crée un compte administrateur
	docker compose exec backend python manage.py createsuperuser

test: test-back lint-front ## Lance tous les tests

test-back: ## Tests backend (pytest)
	docker compose exec backend pytest

lint-front: ## Vérifie les types et le lint du front
	docker compose exec frontend npm run typecheck
	docker compose exec frontend npm run lint

shell: ## Shell Django
	docker compose exec backend python manage.py shell

stripe: ## Relaie les webhooks Stripe vers le backend local (Stripe CLI requis)
	stripe listen --forward-to localhost:8000/api/paiements/webhook/
