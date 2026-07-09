@echo off
REM Script de setup automático para Alba Setter App

echo.
echo 🚀 Alba Setter App - Setup Automático
echo ======================================
echo.

REM Verificar Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js no está instalado
    echo 📥 Descargalo desde: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✅ Node.js %NODE_VERSION%
echo ✅ npm %NPM_VERSION%
echo.

echo 📦 Instalando dependencias...
call npm install --legacy-peer-deps

echo.
echo ✅ Setup completado!
echo.
echo Próximos pasos:
echo 1. npm start          - Ejecutar en desarrollo
echo 2. npm run build      - Build para producción
echo.
echo Para deploy:
echo 📖 Lee el archivo: GITHUB_NETLIFY_SETUP.md
echo.
pause
