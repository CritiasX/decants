# Decants

Decoupled application with a React/Three.js frontend, a NestJS REST API, and MySQL.

## Requirements

- Node.js 20.19+ or 22.12+
- MySQL 8+

## Project structure

```text
frontend/src/
  app/                 App composition
  features/
    health/            API health request and status hook
    home/              Home page and fragrance scene
  styles/              Global styles
backend/src/
  database/            MySQL connection module and service
  health/               Health endpoint module, controller, and service
  app.module.ts         Root module
  main.ts               API bootstrap
backend/test/           API end-to-end tests
```

## Setup

1. Install all workspace dependencies:

   ```sh
   npm install
   ```

2. Create the database in MySQL:

   ```sql
   CREATE DATABASE decants;
   ```

3. Copy the backend environment template and set your MySQL credentials:

   ```powershell
   Copy-Item backend\.env.example backend\.env
   ```

   The MySQL server must be running, and the `decants` database must exist.
4. Start both apps from the repository root:

   ```sh
   npm run dev
   ```

The React app runs at `http://localhost:5173`. The NestJS API runs separately at `http://localhost:3001`; its `GET /api/health` endpoint checks the MySQL connection. The Vite dev server proxies `/api` requests to the backend.

To run either process by itself, use `npm run dev:frontend` or `npm run dev:backend`.

## Build

```sh
npm run build
```
