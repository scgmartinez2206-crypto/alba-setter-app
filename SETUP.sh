#!/bin/bash

# Script de setup automático para Alba Setter App

echo "🚀 Alba Setter App - Setup Automático"
echo "======================================"
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo "📥 Descargalo desde: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node --version)"
echo "✅ npm $(npm --version)"
echo ""

# Instalar dependencias
echo "📦 Instalando dependencias..."
npm install --legacy-peer-deps

echo ""
echo "✅ Setup completado!"
echo ""
echo "Próximos pasos:"
echo "1. npm start          → Ejecutar en desarrollo"
echo "2. npm run build      → Build para producción"
echo ""
echo "Para deploy:"
echo "📖 Lee el archivo: GITHUB_NETLIFY_SETUP.md"
echo ""
