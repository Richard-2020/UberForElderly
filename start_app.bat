@echo off
echo Starting Tech Savvy Rides with MongoDB...
echo.

echo Checking if Node.js is installed...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Checking if MongoDB is running...
netstat -an | find "27017" >nul 2>&1
if %errorlevel% neq 0 (
    echo WARNING: MongoDB doesn't appear to be running on port 27017
    echo Please start MongoDB before continuing
    echo.
    echo To start MongoDB on Windows:
    echo   net start MongoDB
    echo.
    pause
)

echo Installing dependencies...
npm install

echo.
echo Starting the server...
echo The server will be available at: http://localhost:3001
echo.
echo Press Ctrl+C to stop the server
echo.

npm start

pause