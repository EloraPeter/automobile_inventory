# Automobile Inventory

MotorMate is a small automobile inventory application with a static HTML frontend and an Express/PostgreSQL API. The frontend includes signup, login, a dashboard, and a form for adding cars.

**Live frontend:** [elorapeter.github.io/automobile_inventory](https://elorapeter.github.io/automobile_inventory/)

## Requirements

- Node.js and npm
- PostgreSQL
- A database created from `ais.sql`

## Run the API locally

1. Create the database and apply the schema:
   ```bash
   createdb new_automobile
   psql -d new_automobile -f ais.sql
   ```
2. Install the root dependencies:
   ```bash
   npm install
   ```
3. Set the environment variables below in your shell.
4. Start the API:
   ```bash
   node backend/server.js
   ```

The API listens on port 5000 by default. Serve the files in `frontend/` with a static file server and open `index.html`. The frontend currently targets `http://localhost:5000/api`, so it is intended for local development.

## Configuration

- `DATABASE_URL` — optional PostgreSQL connection string. If omitted, configure `PGHOST`, `PGPORT`, `PGDATABASE`, `PGUSER`, and `PGPASSWORD`.
- `JWT_SECRET` — a long, random secret used to sign login tokens. Never commit its value.
- `PORT` — optional API port (defaults to `5000`).

## API routes

- `POST /api/auth/signup` — create an account
- `POST /api/auth/login` — verify credentials and return a token
- `GET /api/inventory` — list the authenticated user's cars
- `POST /api/inventory/add` — add a car for the authenticated user

## Important deployment and security notes

GitHub Pages hosts only static files; it does not run the Express API. The deployed frontend link does not provide a production backend. Before exposing this application publicly, deploy the API and PostgreSQL database to a suitable host, configure the frontend API URL, and use HTTPS and production-grade database and token secrets.

The previous source contained a literal database password. This branch removes hard-coded credentials, but the old value remains in Git history. Rotate that database password before using the database again; changing the source does not revoke a credential.

The repository also contains a tracked `node_modules/` directory. The added `.gitignore` prevents new dependency files from being added, but does not remove already tracked files.

## Repository layout

- `frontend/` — static pages, styles, images, and browser API calls
- `backend/` — Express server, authentication and inventory routes
- `ais.sql` — database schema
- `package.json` — Node dependencies


### Credentials

Copy `.env.example` to `.env` and provide newly issued `DATABASE_URL` and `JWT_SECRET` values. The older `New folder/` server also uses these environment variables. Rotate database and token credentials that were committed previously before reusing the service; deleting current files does not remove old Git history.
