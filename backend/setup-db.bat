@echo off
echo Setting up PharmaHistory database...
echo.

REM Create database if not exists
psql -U postgres -c "CREATE DATABASE pharmahistory;" 2>nul
if %errorlevel% equ 0 (
    echo Database created successfully
) else (
    echo Database already exists or error occurred
)

REM Run schema
echo.
echo Running schema...
psql -U postgres -d pharmahistory -f schema.sql

echo.
echo Database setup complete!
pause
