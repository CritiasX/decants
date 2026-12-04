# Decants

A [Next.js](https://nextjs.org) app using [Three.js](https://threejs.org) for 3D graphics and MySQL for persistence.

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set your MySQL connection values.
3. Start the development server with `npm run dev`.

Open [http://localhost:3000](http://localhost:3000). MySQL must be running and the configured database must exist.

The `GET /api/db/health` endpoint runs a simple query to verify the database connection.

Use Three.js from client components (`"use client"`) when accessing browser APIs such as WebGL.

## Scripts

- `npm run dev` — start the development server
- `npm run lint` — run ESLint
- `npm run build` — create a production build
