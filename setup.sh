#!/bin/bash
# Script de setup para el proyecto

set -e

echo "🦸 Configurando SPA Superhéroes..."
echo ""

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar Docker
echo -e "${YELLOW}Verificando Docker...${NC}"
if ! command -v docker &> /dev/null; then
    echo -e "${RED}Docker no está instalado${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Docker instalado${NC}"

# Verificar Docker Compose
echo -e "${YELLOW}Verificando Docker Compose...${NC}"
if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}Docker Compose no está instalado${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Docker Compose instalado${NC}"

# Crear archivo .env si no existe
if [ ! -f backend/.env ]; then
    echo -e "${YELLOW}Creando archivo .env...${NC}"
    cp backend/.env.example backend/.env
    echo -e "${GREEN}✓ Archivo .env creado${NC}"
fi

# Instalar dependencias de Node
echo -e "${YELLOW}Instalando dependencias del backend...${NC}"
cd backend
npm install
cd ..
echo -e "${GREEN}✓ Dependencias instaladas${NC}"

# Levantar contenedores
echo -e "${YELLOW}Levantando contenedores Docker...${NC}"
docker-compose up -d
echo -e "${GREEN}✓ Contenedores levantados${NC}"

echo ""
echo -e "${GREEN}🚀 Setup completado${NC}"
echo ""
echo "Próximos pasos:"
echo "  - Backend: cd backend && npm run dev"
echo "  - API disponible en: http://localhost:3000"
echo "  - MongoDB disponible en: mongodb://localhost:27017"
echo ""
