@echo off
echo ========================================
echo   Valentine's Day App - Quick Deploy
echo ========================================
echo.

echo Checking Git status...
git --version
if %errorlevel% neq 0 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/downloads
    pause
    exit /b 1
)

echo.
echo ========================================
echo   DEPLOYMENT OPTIONS
echo ========================================
echo.
echo 1. Initialize Git Repository (First time only)
echo 2. Commit Changes
echo 3. Push to GitHub
echo 4. View Deployment Guide
echo 5. Exit
echo.

set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto init_git
if "%choice%"=="2" goto commit
if "%choice%"=="3" goto push
if "%choice%"=="4" goto guide
if "%choice%"=="5" goto end

echo Invalid choice!
pause
goto end

:init_git
echo.
echo Initializing Git repository...
git init
git add .
git commit -m "Initial commit - Valentine's Day App"
echo.
echo ========================================
echo Git repository initialized!
echo ========================================
echo.
echo NEXT STEPS:
echo 1. Go to https://github.com/new
echo 2. Create a new repository (name: valentine-day-app)
echo 3. Make it PRIVATE to keep your photos secure
echo 4. Copy the commands GitHub shows you
echo 5. Run this script again and choose option 3
echo.
pause
goto end

:commit
echo.
set /p message="Enter commit message (or press Enter for default): "
if "%message%"=="" set message="Updated Valentine's Day App"
echo.
echo Committing changes...
git add .
git commit -m "%message%"
echo.
echo ========================================
echo Changes committed successfully!
echo ========================================
echo.
echo Run this script again and choose option 3 to push to GitHub
echo.
pause
goto end

:push
echo.
echo Pushing to GitHub...
git push
if %errorlevel% neq 0 (
    echo.
    echo ========================================
    echo ERROR: Push failed!
    echo ========================================
    echo.
    echo This might be because:
    echo 1. You haven't set up the remote repository yet
    echo 2. You need to authenticate with GitHub
    echo.
    echo To set up remote repository, run:
    echo git remote add origin https://github.com/YOUR-USERNAME/valentine-day-app.git
    echo git branch -M main
    echo git push -u origin main
    echo.
    pause
    goto end
)
echo.
echo ========================================
echo Pushed to GitHub successfully!
echo ========================================
echo.
echo Your changes will auto-deploy to Netlify in ~30 seconds!
echo.
pause
goto end

:guide
echo.
echo Opening deployment guide...
start DEPLOYMENT.md
goto end

:end
echo.
echo Thank you for using the deployment script!
echo.
pause
