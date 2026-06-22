#!/bin/bash
################################################################################
# LIGHTHOUSE PERFORMANCE TEST SCRIPT
# Performs web performance testing
# Purpose: Verify page load times and performance metrics
################################################################################

set -e

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
LIGHTHOUSE_DIR="lighthouse-reports-$TIMESTAMP"
LOG_FILE="$LIGHTHOUSE_DIR/lighthouse-$TIMESTAMP.log"

echo "[$(date)] ========== LIGHTHOUSE PERFORMANCE TEST STARTING ==========" | tee $LOG_FILE

# Create results directory
mkdir -p "$LIGHTHOUSE_DIR"

# Install Lighthouse if needed
if ! command -v lighthouse &> /dev/null; then
    echo "Installing Lighthouse..."
    npm install -g @lhci/cli@latest lighthouse
fi

# Test URLs
URLS=(
    "http://localhost:3100"
    "http://localhost:5173"
    "http://localhost:3000"
)

TOTAL_SCORE=0
URL_COUNT=0

for url in "${URLS[@]}"; do
    echo "" | tee -a $LOG_FILE
    echo "Testing: $url" | tee -a $LOG_FILE
    
    # Run Lighthouse
    lighthouse "$url" \
        --quiet \
        --chrome-flags="--headless --no-sandbox" \
        --output=json \
        --output-path="$LIGHTHOUSE_DIR/lighthouse-${url//\//_}.json" \
        2>&1 | tee -a $LOG_FILE || true
    
    # Parse score
    if [ -f "$LIGHTHOUSE_DIR/lighthouse-${url//\//_}.json" ]; then
        SCORE=$(jq '.categories.performance.score * 100' "$LIGHTHOUSE_DIR/lighthouse-${url//\//_}.json")
        echo "Performance Score: $SCORE" | tee -a $LOG_FILE
        TOTAL_SCORE=$(echo "$TOTAL_SCORE + $SCORE" | bc)
        URL_COUNT=$((URL_COUNT + 1))
    fi
done

# Summary
if [ $URL_COUNT -gt 0 ]; then
    AVG_SCORE=$(echo "scale=2; $TOTAL_SCORE / $URL_COUNT" | bc)
    
    echo "" | tee -a $LOG_FILE
    echo "========== LIGHTHOUSE SUMMARY ==========" | tee -a $LOG_FILE
    echo "URLs Tested: $URL_COUNT" | tee -a $LOG_FILE
    echo "Average Score: $AVG_SCORE" | tee -a $LOG_FILE
    
    # Check threshold
    if (( $(echo "$AVG_SCORE >= 80" | bc -l) )); then
        echo "✅ PASS: Performance score meets threshold (≥80)" | tee -a $LOG_FILE
        EXIT_CODE=0
    else
        echo "⚠️  WARNING: Performance score below ideal (${AVG_SCORE} < 80)" | tee -a $LOG_FILE
        EXIT_CODE=1
    fi
fi

echo "Reports saved to: $LIGHTHOUSE_DIR/" | tee -a $LOG_FILE

exit $EXIT_CODE
