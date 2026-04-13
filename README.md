# Fastify JWT Plugin Demo

This is a sample project demonstrating how to use the `@fastify/jwt` plugin in a **Fastify** application written in **TypeScript**.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [pnpm](https://pnpm.io/) (used for package management)

## Installation

1. Clone or download the repository.
2. Install dependencies using `pnpm`:

```bash
pnpm install
```

## Running the Development Server

You can run the server in development mode using `tsx` (which executes TypeScript files directly):

```bash
pnpm run dev
```

The server will start on port `39423` by default. *(This port was selected dynamically during setup to avoid conflicts)*.

## Testing the API

The project exposes two endpoints to test:
- `POST /api/login` — Returns a signed JWT token.
- `GET /api/protected` — A protected route that requires the token.

### Option 1: Using Bruno (Recommended)

A [Bruno](https://www.usebruno.com/) collection is included in the `bruno/` directory for easy end-to-end testing without tedious manual copy-pasting.
1. Download and install **Bruno API Client**.
2. Click **Open Collection** and point it to the `bruno/` directory.
3. Open the **Login** request and hit "Send". 
4. The request has a post-response script that will automatically extract the `token` from the response and set it as an environment variable.
5. You can now immediately execute the **Protected Route** request which will use the stored token seamlessly.

### Option 2: Using cURL

**1. Login and get a token**
```bash
curl -X POST http://localhost:39423/api/login \
     -H "Content-Type: application/json" \
     -d '{"username": "demo_user"}'
```

**2. Access the protected route**
Take the token returned from the previous step and provide it in the Authorization header:
```bash
curl -X GET http://localhost:39423/api/protected \
     -H "Authorization: Bearer <YOUR_TOKEN_HERE>"
```

## Project Structure

- `src/app.ts`: Main application entry point containing the `@fastify/jwt` setup logic and routes.
- `bruno/`: Contains the Bruno API client configuration to test the endpoints.
- `package.json` & `tsconfig.json`: Project and TypeScript configurations.
