#!/bin/bash
################################################################################
# JEST COVERAGE TEST SCRIPT
# Generates comprehensive test coverage reports
# Purpose: Verify test coverage meets standards
################################################################################

set -e

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
COVERAGE_DIR="coverage-reports-$TIMESTAMP"
LOG_FILE="$COVERAGE_DIR/jest-coverage-$TIMESTAMP.log"

echo "[$(date)] ========== JEST COVERAGE TEST STARTING ==========" | tee $LOG_FILE

# Create results directory
mkdir -p "$COVERAGE_DIR"

# Projects to test
PROJECTS=(
    "backend"
    "frontend-web"
    "dashboard"
)

TOTAL_STATEMENTS=0
TOTAL_BRANCHES=0
TOTAL_FUNCTIONS=0
TOTAL_LINES=0
PROJECT_COUNT=0

for project in "${PROJECTS[@]}"; do
    echo "" | tee -a $LOG_FILE
    echo "========== Testing: $project ==========" | tee -a $LOG_FILE
    
    if [ ! -f "$project/package.json" ]; then
        echo "Skipping $project (no package.json)" | tee -a $LOG_FILE
        continue
    fi
    
    cd "$project"
    
    # Install dependencies
    npm install 2>&1 | head -20 | tee -a "../$LOG_FILE"
    
    # Run tests with coverage
    npm run test:coverage 2>&1 | tee -a "../$COVERAGE_DIR/$project-coverage.log" || true
    
    # Copy coverage report
    if [ -d "coverage" ]; then
        cp -r coverage "../$COVERAGE_DIR/$project-coverage"
        
        # Parse coverage summary
        if [ -f "coverage/coverage-summary.json" ]; then
            STATEMENTS=$(jq '.total.statements.pct // 0' coverage/coverage-summary.json)
            BRANCHES=$(jq '.total.branches.pct // 0' coverage/coverage-summary.json)
            FUNCTIONS=$(jq '.total.functions.pct // 0' coverage/coverage-summary.json)
            LINES=$(jq '.total.lines.pct // 0' coverage/coverage-summary.json)
            
            echo "$project - Statements: ${STATEMENTS}% | Branches: ${BRANCHES}% | Functions: ${FUNCTIONS}% | Lines: ${LINES}%" | tee -a "../$LOG_FILE"
            
            TOTAL_STATEMENTS=$(echo "$TOTAL_STATEMENTS + $STATEMENTS" | bc)
            TOTAL_BRANCHES=$(echo "$TOTAL_BRANCHES + $BRANCHES" | bc)
            TOTAL_FUNCTIONS=$(echo "$TOTAL_FUNCTIONS + $FUNCTIONS" | bc)
            TOTAL_LINES=$(echo "$TOTAL_LINES + $LINES" | bc)
            PROJECT_COUNT=$((PROJECT_COUNT + 1))
        fi
    fi
    
    cd ..
done

# Calculate averages
if [ $PROJECT_COUNT -gt 0 ]; then
    AVG_STATEMENTS=$(echo "scale=2; $TOTAL_STATEMENTS / $PROJECT_COUNT" | bc)
    AVG_BRANCHES=$(echo "scale=2; $TOTAL_BRANCHES / $PROJECT_COUNT" | bc)
    AVG_FUNCTIONS=$(echo "scale=2; $TOTAL_FUNCTIONS / $PROJECT_COUNT" | bc)
    AVG_LINES=$(echo "scale=2; $TOTAL_LINES / $PROJECT_COUNT" | bc)
    
    echo "" | tee -a $LOG_FILE
    echo "========== COVERAGE SUMMARY ==========" | tee -a $LOG_FILE
    echo "Projects Tested: $PROJECT_COUNT" | tee -a $LOG_FILE
    echo "Average Statements: ${AVG_STATEMENTS}%" | tee -a $LOG_FILE
    echo "Average Branches: ${AVG_BRANCHES}%" | tee -a $LOG_FILE
    echo "Average Functions: ${AVG_FUNCTIONS}%" | tee -a $LOG_FILE
    echo "Average Lines: ${AVG_LINES}%" | tee -a $LOG_FILE
    
    # Check threshold
    if (( $(echo "$AVG_STATEMENTS >= 75" | bc -l) )); then
        echo "✅ PASS: Coverage meets minimum threshold (≥75%)" | tee -a $LOG_FILE
        EXIT_CODE=0
    else
        echo "❌ FAIL: Coverage below threshold (${AVG_STATEMENTS}% < 75%)" | tee -a $LOG_FILE
        EXIT_CODE=1
    fi
fi

echo "Coverage reports saved to: $COVERAGE_DIR/" | tee -a $LOG_FILE

exit $EXIT_CODE
