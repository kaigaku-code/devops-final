# DevOps Final Project

## Описание
Node.js-приложение с Docker Compose, CI/CD и мониторингом через Prometheus и Grafana.

## Стек технологий
- Node.js 20, Express, prom-client
- Docker, Docker Compose
- GitHub Actions, GitHub Container Registry (GHCR)
- Prometheus, Grafana

## Локальный запуск
1. `docker compose config --quiet`
2. `docker compose up -d --build`
3. Приложение: http://localhost:3000
4. Prometheus: http://localhost:9090
5. Grafana: http://localhost:3001 (admin / admin)

## CI/CD
- **lint**: проверка кода ESLint при push/PR в main/develop.
- **test**: запуск Jest с сервисным контейнером PostgreSQL 16.
- **build-and-push**: сборка и публикация образа в GHCR только при push в main.

## Автор
Сaфия, [Твоя группа], 2026
