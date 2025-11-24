# Qred Card Dashboard

Mobile-first card management dashboard with Node.js backend and Ionic Angular frontend.

## Task 1: Strategy & Collaboration Proposal

![Frontend-Backend Alignment Architecture](./task%201/task1.svg)

*Architecture diagram illustrating the Frontend-Backend alignment process across four phases: Requirements Gathering, API Specification, Parallel Development, and Continuous Improvement.*

## Quick Start

```bash
docker-compose up -d
```

- Frontend: http://localhost:8080
- Backend API: http://localhost:3000
- Test Company ID: `33c70171-0f3b-4aed-956b-c7cfb32530fa`

## Tech Stack

**Backend:** Node.js 20, Express 4.18, Prisma 5.7, PostgreSQL 16, Jest 30
**Frontend:** Angular 20, Ionic 8, Capacitor 7

## Run Tests

```bash
cd backend
npm run docker:test:up  # Start test database
npm test                # Run tests
npm run docker:test:down # Stop test database
```

## Local Development

**Backend:**
```bash
cd backend
npm install
docker-compose up -d postgres
npm run prisma:migrate
npm run prisma:seed
npm run dev  # Runs on http://localhost:3000
```

**Frontend:**
```bash
cd frontend
npm install
npm start  # Runs on http://localhost:8100
```

## Project Structure

```
backend/     # Express API + Prisma ORM
frontend/    # Ionic Angular mobile app
```