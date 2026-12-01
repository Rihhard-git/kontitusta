#!/bin/bash
set -e

MIGRATOR_PASS=$(cat /run/secrets/migrator_password)
APPUSER_PASS=$(cat /run/secrets/appuser_password)

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL

    CREATE ROLE migrator WITH LOGIN PASSWORD '${MIGRATOR_PASS}';
    CREATE ROLE appuser WITH LOGIN PASSWORD '${APPUSER_PASS}';

    GRANT CONNECT ON DATABASE ${POSTGRES_DB} TO migrator, appuser;

    GRANT USAGE, CREATE ON SCHEMA public TO migrator;

    GRANT USAGE ON SCHEMA public TO appuser;

    ALTER DEFAULT PRIVILEGES FOR ROLE migrator IN SCHEMA public
    GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO appuser;
    ALTER DEFAULT PRIVILEGES FOR ROLE migrator IN SCHEMA public
    GRANT USAGE, SELECT ON SEQUENCES TO appuser;
EOSQL
