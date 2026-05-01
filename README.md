# Proyecto: CRUD Distritos (Vite + Express)

Este proyecto implementa una arquitectura desacoplada para el mantenimiento de la tabla `distritos` usando **Node.js (Express)** para el Backend y **Vite (Vanilla JS)** para el Frontend.

## 1. Estructura de Carpetas

```text
/
├── BackEnd/
│   ├── config/
│   │   └── db.js                   # Configuración de conexión a MySQL (mysql2/promise)
│   ├── controllers/
│   │   └── distrito.controller.js  # Lógica de negocio, paginación, y manejo de errores
│   ├── models/
│   │   └── distrito.model.js       # Consultas SQL (SELECT con LIKE, LIMIT/OFFSET, INSERT)
│   ├── routes/
│   │   └── distrito.routes.js      # Definición de endpoints RESTful (/api/distritos)
│   ├── index.js                    # Punto de entrada del Backend (Servidor Express)
│   └── package.json                # Dependencias (express, cors, mysql2)
│
├── FrontEnd/
│   ├── public/
│   │   └── img/                    # Imágenes estáticas
│   ├── src/
│   │   ├── main.js                 # Lógica para index.html (Fetch, render, paginación, búsqueda)
│   │   ├── nuevo.js                # Lógica para nuevo.html (Fetch POST)
│   │   └── style.css               # Estilos globales (Premium, Modo Oscuro, Glassmorphism)
│   ├── index.html                  # Grilla principal, buscador y paginación
│   ├── nuevo.html                  # Formulario de registro de nuevo distrito
│   └── package.json                # Dependencias de Vite
│
├── database.sql                    # Script de creación de BD, tabla e inserts (25 registros)
└── README.md                       # Documentación actual
```

## 2. Base de Datos (MySQL)
La base de datos utilizada es `ventas_db` con la tabla `distritos`. 
Si necesitas recrearla o poblarla, puedes ejecutar el archivo `database.sql` incluido en la raíz de este proyecto en tu gestor de base de datos favorito (ej: phpMyAdmin, DBeaver, MySQL Workbench).

## 3. Guía de Ejecución Paso a Paso

Para ejecutar el proyecto, necesitas abrir **dos terminales separadas** (una para el Backend y otra para el Frontend).

### Paso 3.1: Levantar el Servidor Backend
1. Abre una terminal y navega a la carpeta del Backend:
   ```bash
   cd BackEnd
   ```
2. Instala las dependencias (si no lo has hecho):
   ```bash
   npm install
   ```
3. Ejecuta el servidor (asegúrate de que XAMPP/MySQL esté encendido):
   ```bash
   node index.js
   ```
   *El servidor debería indicar que está corriendo en `http://localhost:3000`*.

### Paso 3.2: Levantar el Entorno Frontend
1. Abre otra terminal y navega a la carpeta del Frontend:
   ```bash
   cd FrontEnd
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Ejecuta Vite:
   ```bash
   npm run dev
   ```
   *Vite proporcionará una URL local (generalmente `http://localhost:5173`). Ábrela en tu navegador para ver la aplicación*.

## 4. Características Implementadas
- **Paginación Técnica Backend/Frontend**: El backend recibe `page` y `limit`, devuelve los datos y el cálculo total de páginas. El frontend muestra controles dinámicos que se deshabilitan o activan según la página actual.
- **Buscador Multicriterio**: Input que filtra en tiempo real por `id_dis`, `nom_dis` o `cod_postal` mediante el operador `LIKE` en SQL.
- **Gestión de Vistas**: `index.html` para listar y buscar; `nuevo.html` para registrar redirigiendo a la lista al terminar.
- **Diseño Premium**: Interfaz visual mejorada utilizando "Glassmorphism", gradientes, modo oscuro suave, tipografía moderna (Inter de Google Fonts) y animaciones CSS (hover states, fade-in).
