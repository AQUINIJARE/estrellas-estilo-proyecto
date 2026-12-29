# Estrellas Estilo - Aplicación Web Dinámica

Aplicación web desarrollada con **React** para **Estrellas Estilo**, un espacio dedicado al cuidado y tratamiento del cabello. Permite navegar entre distintas secciones, consultar un catálogo obtenido desde una API pública gratuita, gestionar productos mediante operaciones CRUD y enviar consultas reales desde el formulario de contacto.

## Funcionalidades principales

- **Navegación multipágina** con React Router DOM (`AppRouter`):
  - **Sobre mí (`/`)**: presentación del emprendimiento y tratamientos capilares.
  - **Productos (`/productos`)**: consumo de API pública con estados de carga/error y operaciones CRUD completas (Crear, Leer, Editar y Eliminar productos).
  - **Resultados (`/resultados`)**: galería dinámica con resultados reales de tratamientos.
  - **Contacto (`/contacto`)**: formulario con validación, confirmación de envío y manejo de errores integrado con Web3Forms.
- **Componentes reutilizables**: `Header`, `Footer`, `ProductCard`, `ProductForm` y `StatusMessages`.
- **Diseño responsive** adaptado a escritorio y dispositivos móviles.

## Tecnologías utilizadas

- **React** y **Vite**
- **JavaScript (ES6+)**
- **React Router DOM**
- **Hooks** (`useState`, `useEffect`)
- **Fetch API**
- **CSS3** (Flexbox y Media Queries)
- **MockAPI.io** (`https://6b337829bd82a14684961b99.mockapi.io/products`)
- **Web3Forms** (envío de correos desde el formulario de contacto)

## Cómo ejecutar el proyecto localmente

- Cloná este repositorio:
   ```bash
   git clone [https://github.com/AQUINIJARE/estrellas-estilo-proyecto.git](https://github.com/AQUINIJARE/estrellas-estilo-proyecto.git)