# Notas SPA (React)
Aplicación de una sola página (SPA) para gestionar notas con autenticación, integración a API REST y gestión de estado en frontend.

## Requisitos
- Node.js 18+
- API backend disponible (por defecto en `http://localhost:3000/api`)

## Instalación
```bash
npm install
```

## Ejecutar en desarrollo
```bash
npm run dev
```

## Variables de entorno
Crea un archivo `.env` en la raíz si quieres apuntar a otra API:
```
VITE_API_URL=http://localhost:3000/api
```

## Rutas principales
- `/login` y `/register`
- `/notes` (protegida)
- `/profile` (protegida)

## Estructura
- Redux Toolkit para estado (`src/store`)
- React Router v6 para rutas
- Axios para llamadas a la API (con token en headers)
