# 📦 Sistema de Gestión de Productos - PYMES

Aplicación web full-stack para control de inventario, análisis de rendimiento y generación de reportes PDF.

---

## 🏗 Stack Tecnológico

| Capa | Tecnología |
|------|-----------|
| Base de datos | PostgreSQL |
| Backend | Node.js + Express |
| ORM | Sequelize |
| Frontend | React + TailwindCSS |
| Comunicación | REST API (JSON) |
| Reportes PDF | Puppeteer (headless Chrome) |
| Gráficos | Recharts |

---

## 🚀 Instalación y Configuración

### 1. Requisitos previos
- Node.js >= 16
- PostgreSQL >= 13
- npm >= 8

### 2. Configurar PostgreSQL

```sql
-- Conectarse como superusuario (psql -U postgres)
CREATE DATABASE product_management;
CREATE USER admin WITH PASSWORD 'admin123';
GRANT ALL PRIVILEGES ON DATABASE product_management TO admin;
\q
```

Opcionalmente ejecutar el script con datos de ejemplo:
```bash
psql -U admin -d product_management -f database/init.sql
```

### 3. Configurar el Backend

```bash
cd backend
npm install
```

Editar el archivo `backend/.env` con tus credenciales reales:
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=admin
DB_PASSWORD=admin123
DB_NAME=product_management
PORT=5000
```

Iniciar el servidor backend:
```bash
npm run dev     # Modo desarrollo (nodemon)
# o
npm start       # Modo producción
```

El backend corre en: `http://localhost:5000`

### 4. Configurar el Frontend

```bash
cd frontend
npm install
npm start
```

El frontend corre en: `http://localhost:3000`

---

## 📁 Estructura del Proyecto

```
product-management/
├── backend/
│   ├── config/
│   │   └── database.js          # Configuración Sequelize + PostgreSQL
│   ├── controllers/
│   │   └── productController.js # Lógica CRUD y estadísticas
│   ├── models/
│   │   └── product.js           # Modelo de datos del producto
│   ├── routes/
│   │   ├── products.js          # Endpoints de productos
│   │   └── reports.js           # Endpoints de reportes PDF
│   ├── services/
│   │   └── reportService.js     # Generación de HTML para reportes
│   ├── utils/
│   │   └── pdfGenerator.js      # Conversión HTML → PDF con Puppeteer
│   ├── .env                     # Variables de entorno
│   ├── package.json
│   └── server.js                # Punto de entrada del servidor
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Layout/
│       │   │   └── Sidebar.jsx       # Menú lateral de navegación
│       │   ├── ProductForm/
│       │   │   └── ProductForm.jsx   # Modal de creación/edición
│       │   └── ProductTable/
│       │       └── ProductTable.jsx  # Tabla con búsqueda y paginación
│       ├── pages/
│       │   ├── Dashboard.jsx    # KPIs + gráficos + tabla de bajo stock
│       │   ├── Products.jsx     # Página de gestión CRUD
│       │   └── Reports.jsx      # Página de generación de PDFs
│       ├── services/
│       │   └── api.js           # Funciones Axios para llamadas a la API
│       ├── App.js               # Router principal
│       ├── index.js             # Punto de entrada React
│       └── index.css            # Estilos TailwindCSS
│
├── database/
│   └── init.sql                 # Script SQL con estructura y datos de ejemplo
└── README.md
```

---

## 🔗 Endpoints de la API

### Productos
| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/products` | Listar con filtros, búsqueda y paginación |
| GET | `/api/products/:id` | Obtener producto por ID |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/:id` | Actualizar producto |
| DELETE | `/api/products/:id` | Eliminar producto |
| GET | `/api/dashboard/stats` | Estadísticas del dashboard |
| GET | `/api/categories` | Listado de categorías |

### Reportes
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/reports/operational` | Genera PDF de inventario operacional |
| POST | `/api/reports/management` | Genera PDF de análisis de gestión |

---

## ✅ Funcionalidades

- **CRUD completo** de productos con validaciones en frontend y backend
- **Dashboard** con KPIs en tiempo real (total productos, valor inventario, bajo stock)
- **Gráficos interactivos** de barras y pastel con Recharts
- **Búsqueda en tiempo real** por nombre, SKU o categoría
- **Paginación** en tabla de productos
- **Alertas visuales** de bajo stock
- **Reportes PDF** profesionales descargables (Operacional y de Gestión)
- **Interfaz responsiva** con TailwindCSS
- **Menú lateral** de navegación colapsable

---

## 🔧 Decisiones Técnicas

- **Sequelize** sobre otros ORMs: mejor soporte para Node.js/PostgreSQL, migraciones automáticas con `sync({ alter: true })`
- **Puppeteer** para PDFs: más simple y fiable que jsreport para reportes HTML personalizados
- **TailwindCSS**: clases utilitarias para diseño rápido y consistente
- **Recharts**: librería de gráficos React con excelente integración y customización
- **React hooks** sin Redux: arquitectura simple suficiente para la escala del proyecto
