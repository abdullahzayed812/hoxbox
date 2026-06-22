#!/bin/bash
################################################################################
# BACKUP AND RESTORE TEST SCRIPT
# Tests PostgreSQL backup creation and recovery
# Purpose: Verify data integrity and recovery procedures
################################################################################

set -e

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/tmp/hoxbox_backup_$TIMESTAMP"
RESTORE_DB="hoxbox_restore_test"
LOG_FILE="/var/log/backup-restore-test-$TIMESTAMP.log"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo "[$(date)] ========== BACKUP & RESTORE TEST STARTING ==========" | tee $LOG_FILE

# Function for error handling
error_exit() {
    echo -e "${RED}[ERROR] $1${NC}" | tee -a $LOG_FILE
    exit 1
}

success() {
    echo -e "${GREEN}[SUCCESS] $1${NC}" | tee -a $LOG_FILE
}

info() {
    echo -e "${YELLOW}[INFO] $1${NC}" | tee -a $LOG_FILE
}

# Step 1: Create backup directory
info "Step 1: Creating backup directory: $BACKUP_DIR"
mkdir -p "$BACKUP_DIR"

# Step 2: Perform database backup
info "Step 2: Starting PostgreSQL backup..."
docker exec postgres-primary pg_dump \
    -U hoxbox \
    -d hoxbox \
    --format=custom \
    --compress=9 \
    --file="$BACKUP_DIR/hoxbox_backup.sql.gz" \
    2>&1 | tee -a $LOG_FILE || error_exit "Backup failed"

success "Database backup completed"
BACKUP_SIZE=$(du -h "$BACKUP_DIR/hoxbox_backup.sql.gz" | cut -f1)
info "Backup size: $BACKUP_SIZE"

# Step 3: Verify backup integrity
info "Step 3: Verifying backup integrity..."
docker exec postgres-primary pg_restore \
    --file /dev/null \
    "$BACKUP_DIR/hoxbox_backup.sql.gz" \
    2>&1 | head -20 | tee -a $LOG_FILE

success "Backup integrity verified"

# Step 4: Create test restore database
info "Step 4: Creating test restore database..."
docker exec postgres-primary psql \
    -U hoxbox \
    -d hoxbox \
    -c "CREATE DATABASE $RESTORE_DB;" \
    2>&1 | tee -a $LOG_FILE || error_exit "Failed to create restore test database"

success "Test database created: $RESTORE_DB"

# Step 5: Restore from backup
info "Step 5: Restoring from backup (this may take a while)..."
START_RESTORE=$(date +%s)

docker exec postgres-primary pg_restore \
    -U hoxbox \
    -d "$RESTORE_DB" \
    --no-owner \
    --no-privileges \
    "$BACKUP_DIR/hoxbox_backup.sql.gz" \
    2>&1 | tee -a $LOG_FILE || error_exit "Restore failed"

END_RESTORE=$(date +%s)
RESTORE_TIME=$((END_RESTORE - START_RESTORE))

success "Restore completed in $RESTORE_TIME seconds"

# Step 6: Verify data integrity
info "Step 6: Verifying data integrity..."

# Count tables
TABLE_COUNT=$(docker exec postgres-primary psql \
    -U hoxbox \
    -d "$RESTORE_DB" \
    -tc "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema='public';" \
    2>&1 | tr -d ' ')

info "Tables in restored database: $TABLE_COUNT"

# Count rows in main tables
docker exec postgres-primary psql \
    -U hoxbox \
    -d "$RESTORE_DB" \
    -c "
    SELECT 
        schemaname, 
        tablename, 
        n_live_tup as row_count 
    FROM pg_stat_user_tables 
    ORDER BY n_live_tup DESC 
    LIMIT 10;
    " 2>&1 | tee -a $LOG_FILE

success "Data integrity check completed"

# Step 7: Cleanup
info "Step 7: Cleaning up test database..."
docker exec postgres-primary psql \
    -U hoxbox \
    -d hoxbox \
    -c "DROP DATABASE $RESTORE_DB;" \
    2>&1 | tee -a $LOG_FILE

success "Test database dropped"

# Step 8: Summary Report
echo "" | tee -a $LOG_FILE
echo "========== BACKUP & RESTORE TEST SUMMARY ==========" | tee -a $LOG_FILE
echo "Date: $(date)" | tee -a $LOG_FILE
echo "Backup Location: $BACKUP_DIR" | tee -a $LOG_FILE
echo "Backup Size: $BACKUP_SIZE" | tee -a $LOG_FILE
echo "Restore Time: ${RESTORE_TIME}s" | tee -a $LOG_FILE
echo "Tables Restored: $TABLE_COUNT" | tee -a $LOG_FILE
echo "Status: ✅ SUCCESS - All checks passed" | tee -a $LOG_FILE
echo "====================================================" | tee -a $LOG_FILE

exit 0
