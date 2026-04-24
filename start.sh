#!/bin/bash

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 Iniciando SPA de Superhéroes...${NC}"

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker no está instalado${NC}"
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}❌ Docker Compose no está instalado${NC}"
    exit 1
fi

echo -e "${YELLOW}📦 Instalando dependencias del backend...${NC}"
cd backend && npm install && cd ..

echo -e "${YELLOW}📦 Instalando dependencias del frontend...${NC}"
cd frontend && npm install && cd ..

echo -e "${YELLOW}🐳 Construyendo y levantando contenedores...${NC}"
docker-compose up -d

sleep 5

echo -e "${YELLOW}💾 Seeding base de datos...${NC}"
docker-compose exec backend npm run seed

echo -e "${GREEN}✅ ¡SPA lista!${NC}"
echo -e "${GREEN}Frontend: http://localhost:5173${NC}"
echo -e "${GREEN}API: http://localhost:3000/api${NC}"
echo -e "${GREEN}MongoDB: localhost:27017${NC}"
