#!/bin/bash
################################################################################
# NPM AUDIT SECURITY SCRIPT
# Scans dependencies for security vulnerabilities
# Purpose: Identify and document all dependency issues
################################################################################

set -e

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
AUDIT_DIR="audit-results-$TIMESTAMP"
LOG_FILE="$AUDIT_DIR/npm-audit-$TIMESTAMP.log"

echo "[$(date)] ========== NPM AUDIT SCAN STARTING ==========" | tee $LOG_FILE

# Create results directory
mkdir -p "$AUDIT_DIR"

# Define projects
PROJECTS=(
    "android-app"
    "ios-app"
    "backend"
    "api"
    "dashboard"
    "frontend-web"
)

TOTAL_CRITICAL=0
TOTAL_HIGH=0
TOTAL_MEDIUM=0
TOTAL_LOW=0

for project in "${PROJECTS[@]}"; do
    echo "" | tee -a $LOG_FILE
    echo "========== Scanning: $project ==========" | tee -a $LOG_FILE
    
    if [ ! -f "$project/package.json" ]; then
        echo "Skipping $project (no package.json)" | tee -a $LOG_FILE
        continue
    fi
    
    cd "$project"
    
    # Run npm audit
    npm audit --json > "../$AUDIT_DIR/$project-audit.json" 2>&1 || true
    
    # Parse results
    CRITICAL=$(jq '.metadata.vulnerabilities.critical // 0' "../$AUDIT_DIR/$project-audit.json")
    HIGH=$(jq '.metadata.vulnerabilities.high // 0' "../$AUDIT_DIR/$project-audit.json")
    MEDIUM=$(jq '.metadata.vulnerabilities.medium // 0' "../$AUDIT_DIR/$project-audit.json")
    LOW=$(jq '.metadata.vulnerabilities.low // 0' "../$AUDIT_DIR/$project-audit.json")
    
    echo "CRITICAL: $CRITICAL | HIGH: $HIGH | MEDIUM: $MEDIUM | LOW: $LOW" | tee -a "../$LOG_FILE"
    
    TOTAL_CRITICAL=$((TOTAL_CRITICAL + CRITICAL))
    TOTAL_HIGH=$((TOTAL_HIGH + HIGH))
    TOTAL_MEDIUM=$((TOTAL_MEDIUM + MEDIUM))
    TOTAL_LOW=$((TOTAL_LOW + LOW))
    
    cd ..
done

# Summary
echo "" | tee -a $LOG_FILE
echo "========== AUDIT SUMMARY ==========" | tee -a $LOG_FILE
echo "CRITICAL: $TOTAL_CRITICAL" | tee -a $LOG_FILE
echo "HIGH: $TOTAL_HIGH" | tee -a $LOG_FILE
echo "MEDIUM: $TOTAL_MEDIUM" | tee -a $LOG_FILE
echo "LOW: $TOTAL_LOW" | tee -a $LOG_FILE

# Check thresholds
if [ $TOTAL_CRITICAL -eq 0 ] && [ $TOTAL_HIGH -le 2 ]; then
    echo "✅ PASS: Vulnerability threshold met" | tee -a $LOG_FILE
    EXIT_CODE=0
else
    echo "❌ FAIL: Vulnerabilities exceed threshold" | tee -a $LOG_FILE
    EXIT_CODE=1
fi

echo "Results saved to: $AUDIT_DIR/" | tee -a $LOG_FILE

exit $EXIT_CODE
