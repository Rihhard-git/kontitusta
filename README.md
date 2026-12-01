# DevOpsSec test project

A small Express API and PostgreSQL setup for team DevOpsSec testing. This is a
development exercise, not a production deployment.

## Requirements

- Docker with the Compose plugin
- Node.js 24 and npm (only needed to run the app or tests outside Docker)

## Start the environment

1. Copy `.env.example` to `.env` and replace the example values.
2. Create the local secret files referenced by `docker-compose.yaml`:
   - `secrets/admin_pw.txt`
   - `secrets/migrator_pw.txt`

   Put a development password in each file. The `appuser_password` secret
   currently reuses `migrator_pw.txt`; update its file mapping in
   `docker-compose.yaml` if you want a separate app-user password.
3. From the repository root, start the services:

   ```sh
   docker compose up --build
   ```

The API is available at <http://localhost:3000> and PostgreSQL at
`localhost:5432`. Try `GET /`, `GET /ping`, or `GET /unauthorized`.

Stop the services with `docker compose down`. PostgreSQL data is stored in
`db_data/` and remains after stopping the services.

## Run locally

```sh
cd express-app
npm ci
npm run dev
```

Run the API tests or linter from `express-app/`:

```sh
npm test
npm run lint
```

Keep `.env` and secret files local; do not commit real credentials. These
development credentials and settings are not suitable for production.