# atelier

Un panel de administración de e-commerce minimalista construido con HTML, CSS y JavaScript puro (vanilla), con Supabase (PostgreSQL) como backend. Es un proyecto de aprendizaje: sin frameworks, sin bundler — solo tres páginas que comparten una hoja de estilos común y una pequeña capa de datos.

## Funcionalidades

- **Catálogo** (`index.html`) — tarjetas de producto renderizadas dinámicamente desde Supabase, con pills de filtro por categoría y conteos en vivo, e imágenes cargadas por URL (con placeholder cuando están vacías).
- **Tabla de inventario** (`productos.html`) — tabla con búsqueda de texto (nombre/descripción) y filtro por categoría trabajando juntos mediante un objeto de estado compartido, más un contador de filas en vivo en el pie.
- **Formulario de producto** (`formulario.html`) — CRUD completo:
  - Modos crear y editar en una sola página (el modo edición se detecta por el `?id=` en la URL).
  - Validación del lado cliente con mensajes de error por campo.
  - Actualizaciones parciales en modo edición: solo se envían los campos llenos; los opcionales vacíos se convierten en `NULL` (se eliminan).
  - **Creación de categoría en línea**: una opción "+ Crear nueva categoría…" en el select revela un input de texto; la categoría se inserta primero y el producto referencia su id real.
  - Modal de confirmación estilizado para eliminar (en vez del `confirm()` nativo), y un modal de resultado para los estados creado/modificado/eliminado.
- **Protección contra duplicados** — una restricción `UNIQUE` sobre `categorias.nombre` en la base de datos, con un mensaje de error amable traducido en el formulario cuando se dispara (código de Postgres `23505`).

## Stack tecnológico

- HTML5, CSS3 y JavaScript puro (sin módulos ES requeridos; los scripts se cargan con `defer`)
- [Supabase](https://supabase.com) (PostgreSQL + API REST autogenerada) vía el [build CDN de supabase-js](https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2)
- Google Fonts: Crimson Pro, Commissioner, Source Code Pro

## Estructura del proyecto

```
atelier/
├── index.html            # catálogo
├── productos.html        # tabla de inventario
├── formulario.html       # formulario crear/editar/eliminar (con modales)
├── esquema.sql           # esquema de Supabase + datos semilla
├── scripts/
│   ├── datosproductos.js # capa de datos (todo el acceso a Supabase)
│   ├── datos.js          # utilidades de la capa de datos (catálogo)
│   ├── index.js          # lógica del catálogo
│   ├── productos.js      # lógica de la tabla
│   └── formulario.js     # lógica del formulario + modales
└── style/
    ├── base.css          # sistema de diseño compartido (reset, topbar, botones)
    ├── index.css
    ├── productos.css
    └── formulario.css
```

Todo el acceso a la base de datos vive en la capa de datos (`datosproductos.js`): `cargarCategorias()`, `cargarProductos()`, `obtenerProducto(id)`, `crearProducto()`, `actualizarProducto(id, datos)` (parcial, con campos permitidos en lista blanca), `eliminarProducto(id)` y `crearCategoria(nombre)`. Las páginas nunca hablan con Supabase directamente.
