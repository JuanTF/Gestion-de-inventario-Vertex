# Vertex | Gestión de inventario

Aplicación web para organizar productos, consultar existencias y registrar movimientos de stock. El proyecto conecta un backend en Python con FastAPI y una interfaz en React para reunir las tareas de inventario en un mismo lugar.

La propuesta busca facilitar el seguimiento de entradas, salidas y ajustes, y ayudar a identificar productos que necesitan reposición.

## Funcionalidades

- Registro, consulta, actualización y eliminación de productos.
- Organización de productos por categorías.
- Gestión de movimientos de stock: entradas, salidas y ajustes.
- Panel de consulta de existencias, rotación y alertas de reposición por umbrales.
- Búsqueda, filtros y paginación de registros.
- Validación de datos y manejo de errores en la API.

## Tecnologías

| Componente | Herramientas |
| --- | --- |
| Backend | Python, FastAPI y Uvicorn |
| Validación de datos | Pydantic |
| Frontend | React |
| Estilos y componentes visuales | Tailwind CSS y Bootstrap |
| Comunicación | API REST |
| Control de versiones | Git y GitHub |

La documentación inicial menciona SQLAlchemy y alternativas de base de datos como PostgreSQL o MySQL, pero no identifica una configuración definitiva. El motor de persistencia, sus dependencias y su conexión deben confirmarse en el código antes de preparar el entorno.

## Organización de la aplicación

El proyecto separa dos responsabilidades:

- **Backend:** recibe las solicitudes, valida los datos y expone las operaciones mediante la API.
- **Frontend:** presenta los formularios, listados y paneles, y consume los servicios del backend.

La estructura `backend/` y `frontend/` del documento inicial era una propuesta. No se presenta aquí como un árbol confirmado del repositorio.

## Ejecución en desarrollo

Los siguientes pasos sirven como guía y deben ajustarse a los archivos y scripts del repositorio. No se ha verificado una instalación completa a partir de esta documentación.

### Backend

Desde la carpeta que contiene `requirements.txt`, crea y activa un entorno virtual:

```bash
python -m venv .venv
```

En Windows, con PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

En macOS o Linux:

```bash
source .venv/bin/activate
```

Instala las dependencias:

```bash
pip install -r requirements.txt
```

Configura la conexión a la base de datos y las variables que utilice realmente la aplicación. El README inicial propone `API_PORT` y `CORS_ORIGINS`; comprueba que el backend las lea antes de utilizarlas.

Si el punto de entrada es `main.py` y la instancia de FastAPI se llama `app`, inicia el servidor con:

```bash
uvicorn main:app --reload --port 8000
```

En esa configuración, la API estará en `http://localhost:8000`. Si está habilitada la documentación interactiva estándar de FastAPI, se encontrará en `http://localhost:8000/docs`.

### Frontend

Desde la carpeta que contiene `package.json`:

```bash
npm install
```

Revisa los scripts y la versión de Node.js indicados en ese archivo. Si existe el script `dev`, ejecuta:

```bash
npm run dev
```

Abre la dirección que indique la terminal y comprueba que el cliente apunte a la URL del backend. El puerto del frontend y la configuración de CORS deben coincidir.

## Rutas de referencia

El documento inicial incluye estas rutas de usuarios. Deben contrastarse con los routers del backend antes de utilizarlas como contrato de la API:

| Método | Ruta | Operación descrita |
| --- | --- | --- |
| GET | `/api/usuario/usuarios` | Listar usuarios |
| POST | `/api/usuario/insert` | Crear un usuario |
| PUT | `/api/usuario/update/{id}` | Modificar un usuario |
| DELETE | `/api/usuario/delete/{id}` | Eliminar un usuario |

Las rutas de productos, categorías y movimientos no estaban detalladas en el README original.

## Alcance y próximos pasos

La autenticación con JWT y la gestión de roles se contemplan como una ampliación de la arquitectura; no se presentan como funcionalidades implementadas y verificadas.

Para completar la documentación, queda por confirmar la base de datos, el árbol real del repositorio, las versiones de las dependencias y los pasos de inicialización. También se pueden incorporar capturas de la aplicación y ejemplos de solicitudes y respuestas de la API.

Esta edición se basa en el README proporcionado. No incluye una revisión del código fuente ni pruebas funcionales de la aplicación.

## Autor

**Juan Manuel Tafur Recuay**
