#!/bin/bash

# Script de diagnostic CSS - SCAAFI

echo "========================================="
echo "🔍 Diagnostic CSS - SCAAFI"
echo "========================================="
echo ""

# Vérifier les fichiers essentiels
echo "✓ Vérification des fichiers..."
if [ -f "styles/main.css" ]; then
    echo "  ✅ styles/main.css trouvé"
else
    echo "  ❌ styles/main.css manquant!"
fi

if [ -f "tailwind.config.js" ]; then
    echo "  ✅ tailwind.config.js trouvé"
else
    echo "  ❌ tailwind.config.js manquant!"
fi

if [ -f "postcss.config.js" ]; then
    echo "  ✅ postcss.config.js trouvé"
else
    echo "  ❌ postcss.config.js manquant!"
fi

if [ -f "vite.config.js" ]; then
    echo "  ✅ vite.config.js trouvé"
else
    echo "  ❌ vite.config.js manquant!"
fi

echo ""
echo "✓ Vérification des dépendances..."

if grep -q '"tailwindcss"' package.json; then
    echo "  ✅ Tailwind CSS installé"
else
    echo "  ❌ Tailwind CSS manquant!"
fi

if grep -q '"postcss"' package.json; then
    echo "  ✅ PostCSS installé"
else
    echo "  ❌ PostCSS manquant!"
fi

if grep -q '"autoprefixer"' package.json; then
    echo "  ✅ Autoprefixer installé"
else
    echo "  ❌ Autoprefixer manquant!"
fi

echo ""
echo "========================================="
echo "📋 Prochaines étapes:"
echo "========================================="
echo ""
echo "1. Installer les dépendances:"
echo "   npm install"
echo ""
echo "2. Démarrer le serveur de développement:"
echo "   npm run dev"
echo ""
echo "3. Nettoyer et reconstruire (si nécessaire):"
echo "   rm -rf node_modules package-lock.json"
echo "   npm install"
echo "   npm run dev"
echo ""
echo "========================================="
