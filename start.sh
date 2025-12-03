#!/bin/bash

# Script de inicio para MoodCanvas
# Colores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}"
echo "╔══════════════════════════════════════════════════════════════╗"
echo "║                                                              ║"
echo "║                  🎨 MOODCANVAS STARTER 🎨                    ║"
echo "║                                                              ║"
echo "╚══════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}❌ Node.js no está instalado${NC}"
    echo "Por favor instala Node.js desde: https://nodejs.org/"
    exit 1
fi

# Verificar si npm está instalado
if ! command -v npm &> /dev/null; then
    echo -e "${YELLOW}❌ npm no está instalado${NC}"
    echo "Por favor instala npm (viene con Node.js)"
    exit 1
fi

echo -e "${GREEN}✅ Node.js $(node --version) detectado${NC}"
echo -e "${GREEN}✅ npm $(npm --version) detectado${NC}"
echo ""

# Verificar si node_modules existe
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Instalando dependencias...${NC}"
    npm install
    
    if [ $? -ne 0 ]; then
        echo -e "${YELLOW}❌ Error al instalar dependencias${NC}"
        exit 1
    fi
    
    echo -e "${GREEN}✅ Dependencias instaladas correctamente${NC}"
    echo ""
else
    echo -e "${GREEN}✅ Dependencias ya instaladas${NC}"
    echo ""
fi

echo -e "${BLUE}🚀 Iniciando MoodCanvas...${NC}"
echo ""
echo -e "${GREEN}La aplicación se abrirá en: http://localhost:3000${NC}"
echo ""
echo -e "${YELLOW}Presiona Ctrl+C para detener el servidor${NC}"
echo ""

# Iniciar la aplicación
npm start
