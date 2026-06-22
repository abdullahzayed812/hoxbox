#!/bin/bash
################################################################################
# SONARQUBE STATIC ANALYSIS SCRIPT
# Performs comprehensive code quality analysis
# Purpose: Identify bugs, vulnerabilities, code smells
################################################################################

set -e

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
SONAR_PROJECT="HOXBOX"
SONAR_URL="${SONARQUBE_URL:-http://localhost:9000}"
SONAR_TOKEN="${SONARQUBE_TOKEN:-admin}"
LOG_FILE="/var/log/sonarqube-scan-$TIMESTAMP.log"

echo "[$(date)] ========== SONARQUBE SCAN STARTING ==========" | tee $LOG_FILE

# Install sonar-scanner if not present
if ! command -v sonar-scanner &> /dev/null; then
    echo "Installing SonarScanner CLI..."
    wget https://binaries.sonarsource.com/Distribution/sonar-scanner-cli/sonar-scanner-cli-5.0.1.3006-linux.zip
    unzip sonar-scanner-cli-5.0.1.3006-linux.zip
    export PATH=$PATH:$(pwd)/sonar-scanner-5.0.1.3006-linux/bin
fi

echo "Running SonarQube analysis..."

# Run scan on backend
echo "Analyzing backend code..." | tee -a $LOG_FILE
sonar-scanner \
    -Dsonar.projectKey=$SONAR_PROJECT \
    -Dsonar.projectName=$SONAR_PROJECT \
    -Dsonar.sources=backend/src \
    -Dsonar.exclusions=**/*.test.ts,**/*.spec.ts,**/node_modules/** \
    -Dsonar.host.url=$SONAR_URL \
    -Dsonar.login=$SONAR_TOKEN \
    2>&1 | tee -a $LOG_FILE

# Wait for analysis to complete
sleep 30

# Get quality gate status
echo "Checking quality gate status..."
curl -s \
    -H "Authorization: Bearer $SONAR_TOKEN" \
    "$SONAR_URL/api/qualitygates/project_status?projectKey=$SONAR_PROJECT" \
    | tee -a $LOG_FILE

# Export report
echo "Exporting SonarQube report..."
curl -s \
    -H "Authorization: Bearer $SONAR_TOKEN" \
    "$SONAR_URL/api/measures/search?projectKey=$SONAR_PROJECT&metricKeys=bugs,vulnerabilities,code_smells,coverage,duplicated_lines_density" \
    -o "sonarqube-report-$TIMESTAMP.json"

echo "✅ SonarQube scan completed"
echo "Report saved to: sonarqube-report-$TIMESTAMP.json"
echo "Dashboard: $SONAR_URL/dashboard?id=$SONAR_PROJECT"

exit 0
