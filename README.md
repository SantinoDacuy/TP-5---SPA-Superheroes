# 🦸 Superhéroes SPA

SPA completa para gestionar personajes de Marvel y DC, permitiendo visualizar, crear, editar y eliminar información de superhéroes.

## 🚀 Inicio Rápido con Docker (Recomendado)

1.  **Levantar contenedores:**
    ```bash
    docker-compose up -d
    ```
2.  **Cargar base de datos (Seed):**
    ```bash
    docker-compose exec backend npm run seed
    ```
3.  **Acceso:**
    -   **Frontend:** [http://localhost:5180](http://localhost:5180)
    -   **API:** [http://localhost:3000/api](http://localhost:3000/api)

---

## ✨ Características

-   **CRUD Completo:** Gestión total de superhéroes.
-   **Filtros:** Navegación por casas (Marvel/DC) y búsqueda dinámica por nombre.
-   **Visualización:** Cards informativas y vista de detalle con carrusel de imágenes.
-   **Responsive:** Diseño optimizado para móviles, tablets y escritorio.
-   **Persistencia:** MongoDB con contenedores Docker.
-   **Feedback:** Notificaciones en tiempo real para todas las acciones.

---

## 🛠️ Tecnologías

-   **Frontend:** Vue.js 3, Vite, Axios, Vue Router.
-   **Backend:** Node.js, Express, Mongoose.
-   **Infraestructura:** Docker & Docker Compose.
-   **Base de Datos:** MongoDB.

---

## 📡 API Endpoints

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/superheroes` | Obtener todos los superhéroes |
| `GET` | `/api/superheroes/casa/:casa` | Filtrar por casa (Marvel/DC) |
| `GET` | `/api/superheroes/:id` | Obtener detalle de un superhéroe |
| `POST` | `/api/superheroes` | Crear nuevo superhéroe |
| `PUT` | `/api/superheroes/:id` | Actualizar datos de un superhéroe |
| `DELETE` | `/api/superheroes/:id` | Eliminar un superhéroe |

---

## 📊 Modelo de Datos

Cada superhéroe cuenta con los siguientes campos:
-   **Nombre:** (Requerido) Nombre de superhéroe.
-   **Nombre Real:** (Opcional) Identidad secreta.
-   **Año de Aparición:** Primera publicación.
-   **Casa:** Marvel o DC.
-   **Biografía:** Breve historia del personaje.
-   **Equipamiento:** Lista de armas o gadgets.
-   **Imágenes:** Array de URLs (mínimo una).

---

## 💻 Desarrollo Local

### Backend
1. `cd backend`
2. `npm install`
3. `npm run dev` (Requiere MongoDB corriendo)
4. `npm run seed` (Para cargar los 40 superhéroes iniciales)

### Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

---

## 🛑 Detener Servicios
```bash
docker-compose down
```
