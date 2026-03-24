# Backend Node.js Boilerplate with Prisma & PostgreSQL

This is a comprehensive boilerplate for a Node.js backend using Express, Prisma (ORM), and PostgreSQL.

## Features

- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL (via Docker)
- **ORM**: Prisma
- **Validation**: Zod
- **Authentication**: JWT & Bcrypt based Auth (Register/Login)
- **Logging**: Winston
- **Linting & Formatting**: ESLint & Prettier
- **Containerization**: Docker Compose

## Prerequisites

- Node.js (v18+)
- Docker & Docker Compose
- npm

## Getting Started

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Environment Setup**

   Copy `.env.example` to `.env` and update the variables:

   ```bash
   cp .env.example .env
   ```

   Ensure `DATABASE_URL` is set to your PostgreSQL connection string. For Docker, it usually looks like:
   `postgresql://postgres:password@localhost:5432/postgres?schema=public`

3. **Start Database**

   Use Docker Compose to start PostgreSQL:

   ```bash
   docker compose up -d
   ```

4. **Initialize Prisma**

   Generate Prisma Client and push the schema to the database:

   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Run the Server**

   Development mode:
   ```bash
   npm run dev
   ```

   The server will start at `http://localhost:8001` (or your defined PORT).

## Project Structure

- `src/app.ts` - App configuration
- `src/server.ts` - Server entry point
- `src/config/` - Configuration files
- `src/controllers/` - Request handlers
- `src/middlewares/` - Express middlewares
- `src/routes/` - API routes
- `src/services/` - Business logic
- `src/utils/` - Utility functions
- `src/schemas/` - Validation schemas
- `prisma/` - Database schema

## API Endpoints

- `GET /` - Health check
- `GET /health` - Improved health check (database connection)
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login

## Scripts

- `npm run dev`: Run in development mode with nodemon
- `npm run lint`: Lint code
- `npm run prisma:generate`: Generate Prisma Client
- `npm run prisma:studio`: Open Prisma Studio

