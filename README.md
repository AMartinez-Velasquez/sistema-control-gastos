# Sistema de Control de Gastos

Sistema completo para gestionar gastos personales con frontend en React + Tailwind CSS y backend en NestJS con PostgreSQL.

## Características

- ✅ Registro de gastos con categorías
- ✅ Gestión de categorías personalizadas
- ✅ Control de deudas fijas mensuales
- ✅ Dashboard con reportes y estadísticas
- ✅ Filtros por mes y año
- ✅ Interfaz responsive con Tailwind CSS

## Requisitos Previos

- Node.js (v16 o superior)
- PostgreSQL
- npm o yarn

## Instalación

### 1. Configurar Base de Datos
```bash
# Crear base de datos en PostgreSQL
createdb gastos_db
```

### 2. Instalar Dependencias
```bash
# Instalar todas las dependencias
npm run install:all
```

### 3. Configurar Variables de Entorno
Editar `backend/.env` con tus credenciales de PostgreSQL:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=tu_usuario
DB_PASSWORD=tu_contraseña
DB_NAME=gastos_db
```

## Ejecución

### Desarrollo
```bash
# Terminal 1 - Backend (puerto 3001)
npm run dev:backend

# Terminal 2 - Frontend (puerto 3000)
npm run dev:frontend
```

### Acceso
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Estructura del Proyecto

```
Sistema de Gastos/
├── backend/                 # NestJS API
│   ├── src/
│   │   ├── entities/       # Entidades TypeORM
│   │   ├── dto/           # Data Transfer Objects
│   │   ├── controllers/   # Controladores REST
│   │   ├── services/      # Lógica de negocio
│   │   └── main.ts        # Punto de entrada
│   └── package.json
├── frontend/               # React + Tailwind
│   ├── src/
│   │   ├── components/    # Componentes reutilizables
│   │   ├── pages/         # Páginas principales
│   │   ├── services/      # Servicios API
│   │   └── App.tsx        # Componente principal
│   └── package.json
└── README.md
```

## API Endpoints

### Gastos
- `GET /gastos` - Listar gastos (con filtros opcionales)
- `POST /gastos` - Crear nuevo gasto
- `GET /gastos/reporte` - Obtener reporte de gastos

### Categorías
- `GET /categorias` - Listar categorías
- `POST /categorias` - Crear nueva categoría

### Deudas Fijas
- `GET /deudas-fijas` - Listar deudas fijas
- `POST /deudas-fijas` - Crear nueva deuda fija
- `PATCH /deudas-fijas/:id/toggle` - Activar/desactivar deuda

## Uso

1. **Crear Categorías**: Primero crea categorías para organizar tus gastos
2. **Registrar Gastos**: Agrega gastos seleccionando una categoría
3. **Configurar Deudas Fijas**: Define gastos recurrentes mensuales
4. **Ver Reportes**: Consulta el dashboard para análisis de gastos
5. **Filtrar por Período**: Usa los filtros de mes/año para reportes específicos
