#!/bin/bash
# Initialize PostgreSQL Replica from Primary

set -e

# Wait for primary to be ready
echo "Waiting for primary database to be ready..."
until pg_isready -h postgres-primary -U hoxbox; do
  echo "Primary is unavailable - sleeping"
  sleep 1
done

echo "Primary is up - creating base backup"

# Remove any existing data
rm -rf "$PGDATA"/*

# Create base backup from primary
pg_basebackup -h postgres-primary -U hoxbox -D "$PGDATA" -Fp -Xs -P -R

# Create recovery signal file (standby mode)
touch "$PGDATA/standby.signal"

echo "Base backup completed"
echo "Replica setup complete"
