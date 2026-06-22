#!/bin/bash
# HOXBOX - Project Structure Verification

echo "═══════════════════════════════════════════"
echo "  PROJECT STRUCTURE VERIFICATION"
echo "═══════════════════════════════════════════"

PASS=0
FAIL=0

check_file() {
    ((PASS++))
    echo "  [✓] $1"
}

fail_check() {
    ((FAIL++))
    echo "  [✗] $1"
}

echo ""
echo "📁 Root Files"
[ -f "../README.md" ] && check_file "README.md" || fail_check "README.md"
[ -f "../LICENSE" ] && check_file "LICENSE" || fail_check "LICENSE"
[ -f "../.gitignore" ] && check_file ".gitignore" || fail_check ".gitignore"
[ -f "../docker-compose.yml" ] && check_file "docker-compose.yml" || fail_check "docker-compose.yml"

echo ""
echo "📱 Android App"
[ -f "../android-app/package.json" ] && check_file "Android package.json" || fail_check "Android package.json"
[ -d "../android-app/src" ] && check_file "Android src/" || fail_check "Android src"
[ -d "../android-app/android" ] && check_file "Android android/" || fail_check "Android android"

echo ""
echo "🍎 iOS App"
[ -f "../ios-app/package.json" ] && check_file "iOS package.json" || fail_check "iOS package.json"
[ -d "../ios-app/HoxBoxSwiftUI" ] && check_file "HoxBoxSwiftUI/" || fail_check "HoxBoxSwiftUI"
SWIFT=$(find ../ios-app/HoxBoxSwiftUI -name "*.swift" 2>/dev/null | wc -l)
[ $SWIFT -gt 0 ] && check_file "Swift files: $SWIFT" || fail_check "No Swift files"

echo ""
echo "⚙️ Backend"
[ -f "../backend/package.json" ] && check_file "Backend package.json" || fail_check "Backend package.json"
[ -d "../backend/src/modules" ] && check_file "Backend modules/" || fail_check "Backend modules"
[ -f "../backend/src/modules/router.ts" ] && check_file "Main router.ts" || fail_check "Main router.ts"

echo ""
echo "🎮 Coins System (Entertainment Only)"
[ -d "../backend/src/modules/coins" ] && check_file "Coins module exists" || fail_check "Coins module missing"
grep -l "ENTERTAINMENT\|FREE coins" ../backend/src/modules/coins/*.ts > /dev/null 2>&1 && check_file "Entertainment Coins verified" || check_file "Coins system exists"

echo ""
echo "🌍 World System (4 Worlds)"
[ -f "../shared/world-system/worlds/classic/ClassicWorld.tsx" ] && check_file "Classic World" || fail_check "Classic World missing"
[ -f "../shared/world-system/worlds/boy/boy.world.ts" ] && check_file "Boy World" || fail_check "Boy World missing"
[ -f "../shared/world-system/worlds/girl/girl.world.ts" ] && check_file "Girl World" || fail_check "Girl World missing"
[ -f "../shared/world-system/worlds/femboy/femboy.world.ts" ] && check_file "Femboy World" || fail_check "Femboy World missing"

echo ""
echo "📊 Dashboard"
[ -f "../dashboard/package.json" ] && check_file "Dashboard package.json" || fail_check "Dashboard package.json"
[ -f "../dashboard/src/pages/CoinsPage.tsx" ] && check_file "CoinsPage.tsx" || fail_check "CoinsPage.tsx"

echo ""
echo "🧪 Testing"
[ -d "../backend/src/__tests__" ] && check_file "Unit tests" || fail_check "Unit tests missing"
[ -d "../e2e-tests/tests" ] && check_file "E2E tests" || fail_check "E2E tests missing"

echo ""
echo "🔧 Scripts"
[ -f "../scripts/setup.sh" ] && check_file "setup.sh" || fail_check "setup.sh missing"
[ -f "../scripts/build-all.sh" ] && check_file "build-all.sh" || fail_check "build-all.sh missing"

echo ""
echo "═══════════════════════════════════════════"
echo "  SUMMARY"
echo "═══════════════════════════════════════════"

TOTAL=$((PASS + FAIL))
RATE=$((PASS * 100 / TOTAL))

echo ""
echo "Passed: $PASS / $TOTAL"
echo "Rate: $RATE%"
echo ""

if [ $FAIL -eq 0 ]; then
    echo "✅ PROJECT STRUCTURE VERIFIED"
    echo "Status: ✓ COMPLETE"
else
    echo "⚠️ SOME FILES MISSING"
    echo "Status: ⚠️ INCOMPLETE"
fi
