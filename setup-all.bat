@echo off
echo ========================================
echo PharmaHistory - Complete Setup
echo ========================================
echo.

echo [1/5] Setting up database...
psql -U postgres -c "CREATE DATABASE pharmahistory;" 2>nul
psql -U postgres -d pharmahistory -f backend\schema.sql
echo Database setup complete!
echo.

echo [2/5] Installing backend dependencies...
cd backend
call npm install
echo.

echo [3/5] Creating test user...
call npm run create-test-user
echo.

echo [4/5] Installing mobile dependencies...
cd ..\mobile
call npm install
echo.

echo [5/5] Setup complete!
echo.
echo ========================================
echo NEXT STEPS:
echo ========================================
echo 1. Edit backend\.env with your AWS/OpenAI keys
echo 2. Edit mobile\.env with your IP address (run: ipconfig)
echo 3. Run: start-backend.bat (in one terminal)
echo 4. Run: start-mobile.bat (in another terminal)
echo.
echo Test Login: +1234567890 / testpass123
echo ========================================
pause
