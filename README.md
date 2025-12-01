# Bookshop Frontend

Aplicación web desarrollada con Next.js 16 y React 19 para la gestión de una librería. Interfaz moderna y responsive que permite gestionar libros, usuarios y autenticación.

## Características

- Autenticación completa: Login y registro de usuarios con persistencia de sesión
- Gestión de libros: Tabla interactiva con filtros, ordenamiento y paginación
- CRUD completo: Crear, leer, actualizar y eliminar libros
- Diseño moderno: Interfaz construida con Tailwind CSS
- Protección de rutas: Acceso restringido a usuarios autenticados
- Responsive: Funciona perfectamente en duferentes tamaños de pantalla

## Requisitos previos

Antes de comenzar, asegúrate de tener:

- Node.js
- npm o yarn
- El backend corriendo en 'http://localhost:3000' (ver el README del proyecto del backend)

## Instalación

1. Clona el repositorio :
   git clone https://github.com/daniel1795/bookshopFE.git


2. Instala las dependencias:
   npm install

3. Configuración de la API (opcional):
   
   Por defecto, la aplicación se conecta al backend en 'http://localhost:3000'.
   .env
   NEXT_PUBLIC_API_URL=http://localhost:3000
   

## Ejecutar la aplicación

npm run dev

La aplicación estará disponible en http://localhost:3001

El puerto 3001 está configurado por defecto para evitar conflictos con el backend que corre en el puerto 3000.


## Uso de la aplicación

### Primera vez

1. Registra un nuevo usuario:
   - Ve a 'http://localhost:3001/register'
   - Completa el formulario con tus datos
   - Serás redirigido automáticamente al inicio

2. O inicia sesión:
   - Ve a 'http://localhost:3001/login'
   - Ingresa tu email y contraseña
   - Si no tienes cuenta, puedes crear una desde el enlace en la página de login

### Funcionalidades principales

Una vez autenticado, tendrás acceso a:

- Ver todos los libros: Tabla con todos los libros disponibles
- Filtrar libros: Por título, autor, año de publicación o estado
- Ordenar: Haz clic en los encabezados de columna para ordenar
- Paginación: Navega entre páginas (10 libros por página)
- Ver detalles: Haz clic en el icono de ojo para ver los detalles de un libro
- Editar libros: Haz clic en el icono de lápiz para editar un libro
- Eliminar libros: Haz clic en el icono de basura para eliminar (con confirmación)
- Crear libros: Usa el botón "Crear Libro" en la parte superior

### Cerrar sesión

Haz clic en el botón "Cerrar sesión" en la esquina superior derecha para salir de tu cuenta.


## Tecnologías utilizadas

- Next.js 16: Framework de React con App Router
- React 19: Biblioteca de UI
- TypeScript: Tipado estático
- Tailwind CSS: Framework de estilos utility-first
- Context API: Manejo de estado global para autenticación

## Autenticación

La aplicación maneja la autenticación de forma automática:

- El token JWT se guarda en 'localStorage' al hacer login o registro
- Se incluye automáticamente en todas las peticiones al backend
- Las rutas protegidas redirigen al login si no estás autenticado
- La sesión persiste al recargar la página

## Responsive Design

La aplicación está completamente optimizada para diferentes tamaños de pantalla:

- Desktop: Tabla completa con todas las columnas visibles
- Tablet: Tabla adaptativa con scroll horizontal si es necesario
- Móvil: Diseño optimizado



## Notas adicionales

- El puerto 3001 está configurado por defecto en los scripts de 'package.json'
- Los datos se persisten en 'localStorage', así que tu sesión se mantiene al recargar
- La aplicación está optimizada para trabajar con el backend en el puerto 3000
- Todos los formularios tienen validación tanto en frontend como en backend
