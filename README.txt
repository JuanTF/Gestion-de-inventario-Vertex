Gestión de inventario – Vertex
==============================

Descripción
-----------
Aplicación web para gestionar inventario (productos, stock y movimientos). Backend en **FastAPI** con APIs REST; frontend en **React** con **Tailwind CSS/Bootstrap**. Incluye paneles, CRUD, búsqueda/filtrado y alertas de reposición.

Características
---------------
- Productos, categorías y movimientos de stock (entrada/salida/ajuste).
- Dashboard con existencias, rotación y alertas por umbrales.
- Búsqueda/filtrado y paginación.
- Validación y manejo de errores en la API.
- Arquitectura lista para autenticación (JWT) y roles.

Tecnologías
-----------
- Backend: **Python**, **FastAPI**, **Uvicorn**, **Pydantic**, **SQLAlchemy** (o equivalente), DB (PostgreSQL/MySQL).
- Frontend: **React**, **Vite/CRA**, **Tailwind CSS**, **Bootstrap** (componentes).
- Otros: **Git/GitHub**.

Estructura del repositorio (sugerida)
-------------------------------------
/backend
  ├─ app/ (config, models, schemas, services)
  ├─ requirements.txt
  └─ main.py
/frontend
  ├─ src/ (pages, components, services/api)
  ├─ package.json
  └─ vite.config.ts / config equivalente

Requisitos previos
------------------
- Python 3.10+
- Node.js 18+ y npm
- Base de datos (PostgreSQL)

Configuración rápida
--------------------
1) Backend
   - Variables de entorno:
     API_PORT=8000
     CORS_ORIGINS=http://localhost:5173
   - Instalación:
     python -m venv .venv && .venv\Scripts\activate
     pip install -r requirements.txt
     uvicorn main:app --reload
   - API en: http://localhost:8000  (Swagger)

2) Frontend
   - npm install
   - npm run dev
   - App en: http://localhost:5173

Endpoints de ejemplo
--------------------
GET    /api/usuario/usuarios    -> listar usuarios
POST   /api/usuario/insert      -> crear usuario
PUT    /api/usuario/update/{id} -> modificar usuario
DELETE /api/usuario/delete/{id} -> eliminar usuario

Creador
-------
Juan Tafur