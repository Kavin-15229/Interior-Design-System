@echo off
title Interior Design System Backend Runner
cd /d "%~dp0"
echo ==================================================
echo   COMPILING JAVA ENTERPRISE CORE LAYERS...
echo ==================================================

if not exist target\classes mkdir target\classes

:: Compile only the standalone core modules and MainApp runner
javac -encoding UTF-8 -d target/classes src/com/studiosystem/model/*.java src/com/studiosystem/dao/*.java src/com/studiosystem/MainApp.java

if %errorlevel% neq 0 (
    echo [CRITICAL ERROR] Compilation failed.
    pause
    exit /b %errorlevel%
)

echo ✅ COMPILATION SUCCESSFUL! LAUNCHING WORKSPACE...
echo ==================================================
echo.

java -cp target/classes com.studiosystem.MainApp
if %errorlevel% neq 0 (
    echo.
    echo [SYSTEM NOTICE] Program closed with an issue.
)
pause

