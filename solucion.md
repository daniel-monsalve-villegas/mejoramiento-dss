# Plan de mejoramiento

Caso:
Una tienda necesita una página web para administrar sus productos, precios y existencias. Desarrolle un sistema de inventario con HTML, CSS, JavaScript y Supabase.

## Contenido
1. [Preparar la base de datos](#1-preparar-la-base-de-datos-cree-un-proyecto-de-prueba-en-supabase-y-ejecute-el-script-del-anexo-en-sql-editor-compruebe-que-las-tablas-y-los-datos-aparecen-en-table-editor)
2. [Comprender el problema](#2-comprender-el-problema-explique-en-pocas-líneas-qué-necesita-la-tienda-y-cómo-su-página-le-ayudará-dibuje-las-dos-tablas-y-su-relación)
3. [Diseñar la página](#3-diseñar-la-página-haga-un-boceto-de-la-lista-de-productos-y-del-formulario-indique-cómo-se-pasa-de-la-lista-al-formulario-y-se-regresa)
4. [Crear la página](#4-crear-la-página-prepare-los-archivos-html-css-y-javascript-incluya-una-tabla-para-mostrar-los-productos-y-un-formulario-para-registrarlos)
5. [Conectar con Supabase](#5-conectar-con-supabase-utilice-la-url-del-proyecto-y-la-clave-pública-publishable-o-anon-muestre-los-productos-guardados-en-la-base-de-datos)
6. [Agregar productos](#6-agregar-productos-permita-guardar-un-producto-con-nombre-descripción-precio-stock-y-categoría-compruebe-que-aparece-en-la-lista)
7. [Editar y eliminar productos](#7-editar-y-eliminar-productos-permita-cambiar-los-datos-de-un-producto-y-eliminarlo-previa-confirmación)
8. [Entregar y sustentar](#8-entregar-y-sustentar-entregue-los-archivos-de-la-aplicación-el-dibujo-de-las-tablas-y-el-boceto-demuestre-cómo-lista-registra-edita-y-elimina-productos-explique-la-conexión)

### 1. *Preparar la base de datos*. Cree un proyecto de prueba en Supabase y ejecute el script del anexo en SQL Editor. Compruebe que las tablas y los datos aparecen en Table Editor.

![script SQL](./asset/20261203_20h06m49s_grim.png)
![creacion entidad categoria](./asset/20261203_20h07m30s_grim.png)
![creacion entidad productos](./asset/20261203_20h07m36s_grim.png)

### 2. *Comprender el problema*. Explique en pocas líneas qué necesita la tienda y cómo su página le ayudará. Dibuje las dos tablas y su relación.

La tienda necesita una sitio web que le permita administrar el catálogo de productos, esto implica agregar productos, modificarlos y eliminarlos para así tener una base de datos más amigable de administrar por el factor visual.
![esquema base de datos](./asset/20261203_20h38m53s_grim.png)

En el dibujo de las tablas se puede evidenciar que estas manejan una relación de uno a muchos, ya que una categoría puede contener muchos productos.

### 3. *Diseñar la página*. Haga un boceto de la lista de productos y del formulario. Indique cómo se pasa de la lista al formulario y se regresa.
![vista catálogo](./asset/20261205_17h46m05s_grim.png)
![vista productos en tabla](./asset/20261205_17h46m17s_grim.png)
![vista nuevo producto](./asset/20261205_17h46m26s_grim.png)

En la vista de Lista de productos se puede evidenciar en la sección superior a la derecha el botón "Nuevo producto" el cual llevaría hacia el formulario para el registro de un nuevo producto. Ya en la vista de Nuevo producto se evidencia en la sección superior a la izquierda se encuentra el botón "Volver a productos" al igual que en la sección inferior al medio el botón "Cancelar" lo cual regresaría al usuario a la vista de Lista de productos.

### 4. *Crear la página*. Prepare los archivos HTML, CSS y JavaScript. Incluya una tabla para mostrar los productos y un formulario para registrarlos.
**Base CSS**
```CSS
  --verde: #1b4d3e;
  --verde-hover: #143c30;
  --oscuro: #1f2937;
  --oscuro-hover: #111827;
  --rojo: #dc2626;
  --gris-footer: #f3f4f6;
  --borde: #d1d5db;
  --borde-suave: #e5e7eb;
  --texto: #111827;
  --texto-2: #374151;
  --texto-suave: #6b7280;

  --ancho-pagina: 68.75rem;

  --color-btn: var(--oscuro);
  --color-btn-hover: var(--oscuro-hover);

  --fuente-titulo: "Crimson Pro", serif;
  --fuente-texto: "Commissioner", sans-serif;
  --fuente-codigo: "Source Code Pro", monospace;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--fuente-texto);
  color: var(--texto-2);
  background-color: #fafaf9;
  padding: 0.875rem;
  min-height: 100vh;
}

.pagina {
  max-width: var(--ancho-pagina);
  margin: 0 auto;
  background: #fff;
  border: 1px solid var(--borde-suave);
  border-radius: 0.25rem;
  overflow: hidden;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.125rem 2.25rem;
  border-bottom: 1px solid var(--borde-suave);
  background: #fff;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--texto-2);
}

.logo strong {
  font-family: var(--fuente-titulo);
  font-weight: 600;
  font-size: 1.125rem;
  color: var(--texto-2);
}

.logo i {
  width: 1px;
  height: 1rem;
  background: #999;
}

.logo span {
  font-size: 0.875rem;
  color: var(--texto-suave);
}

.menu {
  display: flex;
  gap: 1.75rem;
}

.menu a {
  text-decoration: none;
  color: var(--texto-suave);
  font-size: 0.875rem;
}

.menu a.activo {
  color: var(--texto);
  font-weight: 600;
  border-bottom: 2px solid var(--texto);
  padding-bottom: 0.125rem;
}

.contenido {
  padding: 2.5rem 2.25rem;
}

.encabezado {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding-bottom: 1.75rem;
  border-bottom: 1px solid var(--borde-suave);
}

.encabezado h1 {
  font: 800 2.5rem var(--fuente-texto);
  line-height: 1.2;
  color: var(--texto);
  margin-bottom: 0.75rem;
}

.enzabezado p {
  color: #4b5563;
  font-size: 1rem;
  line-height: 1.6;
  max-width: 37.5rem;
}

.btn-principal,
.btn-guardar {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--color-btn);
  color: #fff;
  border: none;
  border-radius: 999px;
  padding: 0.65rem 1.25rem;
  font: 500 0.875rem var(--fuente-texto);
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: background 0.15s;
}

.btn-principal:hover,
.btn-guardar:hover {
  background: var(--color-btn-hover);
}

.btn-principal svg,
.btn-guardar svg {
  width: 1rem;
  height: 1rem;
}

.btn-editar {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  background: none;
  border: 1px solid var(--borde);
  border-radius: 999px;
  padding: 0.375rem 0.75rem;
  font: 0.8125rem var(--fuente-texto);
  color: var(--texto-2);
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s, color 0.15s
}

.btn-editar:hover {
  background: var(--gris-footer);
}

.btn-editar svg {
  width: 0.875rem;
  height: 0.875rem;
}

@media (max-width: 700px) {

  .contenido,
  .topbar,
  .pie {
    padding-inline: 1.25rem;
  }

  .encabezado {
    flex-direction: column;
    align-items: flex-start;
  }
}
```
---
**Index.html**
```HTML
<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Commissioner:wght@100..900&family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Source+Code+Pro:ital,wght@0,200..900;1,200..900&display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="./style/base.css">
  <link rel="stylesheet" href="./style/index.css">
  <script src="./scripts/index.js" defer></script>
  <title>atelier</title>
</head>

<body>
  <div class="pagina">
    <header class="topbar">
      <a href="#" class="logo">
        <strong>atelier.</strong>
        <i></i>
        <span>/ inicio</span>
      </a>
      <nav class="menu">
        <a href="#" class="activo">Inicio</a>
        <a href="./productos.html">Productos</a>
        <a href="./formulario.html">Nuevo producto</a>
      </nav>
    </header>

    <main class="contenido">

      <section class="encabezado">
        <div>
          <h1>Catálogo de productos</h1>
          <p>Explora los productos disponibles por categoría o pasa a la vista de tabla para administrar el inventario
          </p>
        </div>
        <a href="./productos.html" class="btn-principal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
          </svg>
          Administrar tabla
        </a>
      </section>

      <section class="herramientas">
        <div class="filtros">
          <button class="pill activa" data-filtro="todos">Todos (3)</button>
          <button class="pill" data-filtro="tecnologia">Tecnología</button>
          <button class="pill" data-filtro="papeleria">Papelería</button>
        </div>
        <div class="buscador">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.5" y2="16.5" />
          </svg>
          <input type="text" id="buscar" placeholder="Buscar producto..." />
        </div>
      </section>

      <section class="rejilla" id="rejilla">

        <article class="tarjeta" data-categoria="tecnologia" data-nombre="mouse">
          <img src="https://cdn.stocksnap.io/img-thumbs/960w/mouse-laptop_FLR8CB5IUO.jpg" alt="Mouse inalámbrico">

          <div class="tarjeta-cuerpo">
            <div class="fila-superior">
              <span class="chip">Tecnología</span>
              <span class="numero">#1</span>
            </div>
            <h3>Mouse</h3>
            <p class="detalle">Inalámbrico - Accesorios</p>
            <hr>
            <div class="fila-inferior">
              <div>
                <p class="precio">$35,000,00</p>
                <p class="stock">10 en stock</p>
              </div>
              <button class="btn-editar">Editar</button>
            </div>
          </div>
        </article>

        <article class="tarjeta" data-categoria="tecnologia" data-nombre="teclado">
          <img src="https://cdn.stocksnap.io/img-thumbs/960w/keyboard-business_VJX4GTYC7I.jpg"
            alt="Teclado inalámbrico">

          <div class="tarjeta-cuerpo">
            <div class="fila-superior">
              <span class="chip">Tecnología</span>
              <span class="numero">#2</span>
            </div>
            <h3>Teclado</h3>
            <p class="detalle">Teclado - Accesorios</p>
            <hr>
            <div class="fila-inferior">
              <div>
                <p class="precio">$85,000.00</p>
                <p class="stock">5 en stock</p>
              </div>
              <button class="btn-editar">Editar</button>
            </div>
          </div>
        </article>

        <article class="tarjeta" data-categoria="papeleria" data-nombre="cuaderno">
          <img src="https://cdn.stocksnap.io/img-thumbs/960w/workspace-office_3H1PTCEQYT.jpg" alt="Cuaderno">

          <div class="tarjeta-cuerpo">
            <div class="fila-superior">
              <span class="chip">Papelería</span>
              <span class="numero">#3</span>
            </div>
            <h3>Cuaderno</h3>
            <p class="detalle">100 hojas - Útiles</p>
            <hr>
            <div class="fila-inferior">
              <div>
                <p class="precio">$12,000.00</p>
                <p class="stock">20 en stock</p>
              </div>
              <button class="btn-editar">Editar</button>
            </div>
          </div>
        </article>

      </section>
    </main>
  </div>
</body>

</html>
```

**Index.css**

```CSS
:root {
  --color-btn: var(--verde);
  --color-btn-hover: var(--verde-hover);

  --chip-fondo: #e8f5e9;
  --chip-texto: #1b4d3e;
  --gris-buscador: #f8f8f8;
  --gris-suave: #f5f5f5;
  --texto-numeros: #888;
}

.encabezado h1 {
  font-size: 2.25rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.herramientas {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin: 1.75rem 0;
  flex-wrap: wrap;
}

.filtros {
  display: flex;
  gap: 0.625rem;
}

.pill {
  border: 1px solid var(--borde);
  background: transparent;
  color: var(--texto-2);
  border-radius: 999px;
  padding: 0.5rem 1.25rem;
  font: 0.875rem var(--fuente-texto);
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.pill:hover {
  background: var(--gris-suave);
}

.pill.activa {
  background: var(--verde);
  border-color: var(--verde);
  color: #fff;
  font-weight: 600;
}

.buscador {
  position: relative;
  flex: 1;
  max-width: 17.5rem;
}

.buscador svg {
  position: absolute;
  left: 0.875rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1rem;
  height: 1rem;
  stroke: var(--texto-suave);
  pointer-events: none;
}

.buscador input {
  width: 100%;
  border: 1px solid transparent;
  background: var(--gris-buscador);
  border-radius: 999px;
  padding: 0.6875rem 0.875rem 0.6875rem 2.5rem;
  font: 0.875rem var(--fuente-texto);
  color: var(--texto-2);
  outline: none;
}

.buscador input::placeholder {
  color: #aaa;
}

.buscador input:focus {
  border-color: var(--verde);
}

.rejilla {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(16.25rem, 1fr));
  gap: 1.5rem;
}

.tarjeta {
  background: #fff;
  border-radius: 0.875rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 0.125rem 0.5rem rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.2s, transform 0.2s;
}

.tarjeta:hover {
  box-shadow: 0 0.375rem 1rem rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.tarjeta img {
  width: 100%;
  height: 12.5rem;
  object-fit: cover;
  display: block;
  background: #f0f0f0;
}

.tarjeta-cuerpo {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.fila-superior {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.chip {
  background: var(--chip-fondo);
  color: var(--chip-texto);
  font: 0.75rem var(--fuente-texto);
  padding: 0.25rem 0.625rem;
  border-radius: 999px;
}

.numero {
  font: 0.75rem var(--fuente-codigo);
  color: var(--texto-numeros);
}

.tarjeta h3 {
  font: 700 1.125rem var(--fuente-texto);
  color: var(--texto);
  margin-bottom: 0.25rem;
}

.tarjeta .detalle {
  font-size: 0.875rem;
  color: #555;
  margin-bottom: 0.75rem;
}

.tarjeta hr {
  border: none;
  border-top: 1px solid var(--borde-suave);
  margin: 0.75rem 0;
}

.fila-inferior {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.precio {
  font: 500 1.25rem var(--fuente-codigo);
  color: var(--texto);
}

.stock {
  font-size: 0.75rem;
  color: var(--texto-suave);
}

.mensaje-estado {
  grid-column: 1 / -1;
  text-align: center;
  color: var(--texto-suave);
  padding: 2.5rem 1rem;
}

.mensaje-estado.error {
  color: #b91c1c;
}

.imagen-placeholder {
  height: 12.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f0f0;
  font: 600 2rem var(--fuente-titulo);
  color: var(--texto-suave);
}
```

**Index.js**
```JS
'use strict'

document.addEventListener("DOMContentLoaded", () => {
  const pills = document.querySelectorAll('.pill');
  const tarjetas = document.querySelectorAll('.tarjeta');
  const inputBuscar = document.getElementById("buscar");

  if (!pills.length) console.warn("No se encontraron botones .pill");
  if (!tarjetas.length) console.warn("No se encontraron tarjetas .tarjeta");
  if (!inputBuscar) console.warn("No se encontró el input #buscar");

  const estado = {
    filtro: "todos",
    texto: ""
  }

  function aplicar() {
    tarjetas.forEach(t => {
      const coincidenciaCategoria = estado.filtro === "todos" || t.dataset.categoria === estado.filtro;
      const coincidenciaTexto = t.dataset.nombre.includes(estado.texto);
      t.style.display = coincidenciaCategoria && coincidenciaTexto ? "" : "none";
    });
  }

  pills.forEach(pill => {
    if (!(pill instanceof Element)) return;
    pill.addEventListener("click", () => {
      const filtro = pill.dataset.filtro;
      if (!filtro) return;

      pills.forEach(p => p.classList.remove("activa"));
      pill.classList.add("activa");

      estado.filtro = filtro;
      aplicar();
    });
  });

  if (inputBuscar) {
    inputBuscar.addEventListener("input", e => {
      estado.texto = e.target.value.trim().toLowerCase();
      aplicar();
    });
  }
})
```
---
**Productos.html (Tabla)**
```HTML
<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Commissioner:wght@100..900&family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Source+Code+Pro:ital,wght@0,200..900;1,200..900&display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="./style/base.css">
  <link rel="stylesheet" href="./style/productos.css">
  <script src="./scripts/productos.js" defer></script>
  <title>atelier / productos</title>
</head>

<body>
  <div class="pagina">
    <header class="topbar">
      <a href="#" class="logo">
        <strong>atelier.</strong>
        <i></i>
        <span>/ productos</span>
      </a>
      <nav class="menu">
        <a href="./index.html">Inicio</a>
        <a href="#" class="activo">Productos</a>
      </nav>
    </header>

    <main class="contenido">
      <section class="encabezado">
        <div>
          <h1>Productos</h1>
          <p>Consulta el inventario actual o crea un nuevo registro. Al pulsar en "+ Nuevo producto" o "Editar" se abre
            el
            formulario.</p>
        </div>
        <a href="./formulario.html" class="btn-principal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Nuevo producto
        </a>
      </section>

      <section class="controles">

        <div class="campo buscador">
          <label for="buscar">Buscar en el catálogo</label>
          <div class="entrada-icono">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="2">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.5" y2="16.5" />
            </svg>
            <input type="text" id="buscar" placeholder="Buscar por nombre o descripción...">
          </div>
        </div>

        <div class="campo filtro">
          <label for="categoria">Filtrar por categoría</label>
          <select id="categoria">
            <option value="todas">Todas las categorías</option>
          </select>
        </div>

      </section>

      <section class="tabla-contenedor">
        <table id="tabla">
          <thead>
            <tr>
              <th>ID</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th class="der">Precio</th>
              <th class="centro">Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody id="tbody-productos">
            <tr class="fila-estado">
              <td colspan="6">Cargando productos...</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>

    <footer class="pie">
      <span>
        Mostrando <strong id="contador">...</strong> productos.
        Ruta actual: <code>/productos</code>
      </span>
      <span>Clic en "+ Nuevo producto" <code>/productos/nuevo</code></span>
    </footer>
  </div>
</body>

</html>
```

**Productos.css (Tabla)**
```CSS
.controles {
  display: flex;
  align-items: flex-end;
  gap: 1rem;
  margin: 1.5rem 0;
  flex-wrap: wrap;
}

.campo {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
}

.campo.buscador {
  min-width: 15rem;
  max-width: 25rem;
}

.campo.filtro {
  min-width: 13rem;
  max-width: 17rem;
}

.campo label {
  font-size: 0.85rem;
  color: var(--texto-suave);
  margin-bottom: 0.25rem;
}

.entrada-icono {
  position: relative;
}

.entrada-icono svg {
  position: absolute;
  left: 0.875rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1rem;
  height: 1rem;
  stroke: var(--texto-suave);
  pointer-events: none;
}

.entrada-icono input {
  width: 100%;
  border: 1px solid var(--borde);
  border-radius: 999px;
  padding: 0.5rem 0.75rem 0.5rem 2.5rem;
  font: 0.9rem var(--fuente-texto);
  color: var(--texto-2);
  outline: none;
  background: #fff;
  transition: border-color 0.2s;
}

.entrada-icono input::placeholder {
  color: #9ca3af;
}

.entrada-icono input:focus {
  border-color: var(--texto-suave);
}

.campo select {
  width: 100%;
  border: 1px solid var(--borde);
  border-radius: 999px;
  padding: 0.5rem 2.5rem 0.5rem 0.75rem;
  font: 0.9rem var(--fuente-texto);
  color: var(--texto-2);
  background: #fff;
  cursor: pointer;
  outline: none;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.875rem center;
  transition: border-color 0.2s;
}

.campo select:focus {
  border-color: var(--texto-suave);
}

.tabla-contenedor {
  border: 1px solid var(--gris-footer);
  border-radius: 0.5rem;
  overflow-x: auto;
  box-shadow: 0 0.125rem 0.5rem rgba(0, 0, 0, 0.05);
}

table {
  width: 100%;
  border-collapse: collapse;
  min-width: 40rem;
}

thead th {
  background: var(--gris-footer);
  color: var(--texto-2);
  font: 600 0.8rem var(--fuente-texto);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  text-align: left;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--borde-suave);
  white-space: nowrap;
}

thead th.der {
  text-align: right;
}

thead th.centro {
  text-align: center;
}

tbody td {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--borde-suave);
  font-size: 0.9rem;
  vertical-align: middle;
  background: #fff;
}

tbody tr:last-child td {
  border-bottom: none;
}

tbody tr:hover td {
  background: #fcfcfb;
}

.celda-id {
  font-weight: 500;
  color: var(--texto);
  white-space: nowrap;
}

.producto-nombre {
  display: block;
  font-weight: 600;
  color: var(--texto);
}

.producto-tipo {
  font-size: 0.8rem;
  color: var(--texto-suave);
}

.badge {
  display: inline-block;
  background: #d1fae5;
  color: #065f46;
  font: 500 0.75rem var(--fuente-texto);
  text-transform: uppercase;
  letter-spacing: 0.03em;
  padding: 0.02rem 0.5rem;
  border-radius: 999px;
  white-space: nowrap;
}

.celda-precio {
  text-align: right;
  font-weight: 500;
  color: var(--texto);
  white-space: nowrap;
}

.celda-stock {
  text-align: center;
  font-weight: 500;
  color: var(--texto);
}

.fila-estado td {
  text-align: center;
  color: var(--texto-suave);
  padding: 2rem 1rem;
}

.fila-estado.error td {
  color: #b91c1c;
}

.pie {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.875rem 2.25rem;
  background: var(--gris-footer);
  border-top: 1px solid var(--borde-suave);
  font-size: 0.85rem;
  color: var(--texto-suave);
  flex-wrap: wrap;
}

.pie strong {
  color: var(--texto-2);
  font-weight: 600;
}

.pie code {
  font: 0.8rem var(--fuente-codigo);
  background: #fff;
  border: 1px solid var(--borde-suave);
  border-radius: 0.25rem;
  padding: 0.125rem 0.375rem;
  color: var(--texto-2);
}

@media (max-width: 700px) {

  .campo.buscador,
  .campo.filtro {
    max-width: none;
  }
}
```

**Productos.js (Tabla)**
```JS
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const tbody = document.getElementById("tbody-productos");
  const inputBuscar = document.getElementById("buscar");
  const selectCategoria = document.getElementById("categoria");
  const contador = document.getElementById("contador");

  if (!tbody) {
    console.warn("No se encontró el tbody #tbody-productos");
    return;
  }
  if (typeof cargarProductos !== "function") {
    console.warn("No se cargó datosproductos.js");
    return;
  }

  function esc(texto) {
    const div = document.createElement("div");
    div.textContent = texto == null ? "" : texto;
    return div.innerHTML;
  }

  const ICONO_EDITAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>';

  try {
    const categorias = await cargarCategorias();
    categorias.forEach(cat => {
      const opcion = document.createElement("option");
      opcion.value = cat.id;
      opcion.textContent = cat.nombre;
      selectCategoria.appendChild(opcion);
    });
  } catch (err) {
    console.warn("No se pudieron cargar las categorías;", err.message);
  }

  let productos = [];

  try {
    productos = await cargarProductos();
  } catch (err) {
    console.error("Error al consultar Supabase:", err);
    tbody.innerHTML = '<tr class="fila-estado error"><td colspan="6">No se pudieron cargar los productos: ' + esc(err.message) + '. Revisa la consola (F12), la publishable key de datosproductos.js y que hayas ejecutado el esquema SQL en Supabase</td></tr>';
    return;
  }

  function renderizarTabla(lista) {
    if (!lista.length) {
      tbody.innerHTML = '<tr class="fila-estado"><td colspan="6">No hay productos todavía. Crea el primero con "+ Nuevo producto".</td></tr>';
      return;
    }

    tbody.innerHTML = lista.map(p => {
      const palabrasBusqueda = [
        p.nombre,
        p.descripcion || "",
        p.categoria_nombre || ""
      ].join(" ").toLowerCase();

      const subtipo = p.descripcion ? `<span class="producto-tipo">${esc(p.descripcion)}</span>` : "";

      return `
      <tr data-id="${p.id}" data-categoria="${p.categoria_id}" data-nombre="${esc(palabrasBusqueda)}">
        <td class="celda-id">#${p.id}</td>
        <td>
          <span class="producto-nombre">${esc(p.nombre)}</span>
          ${subtipo}
        </td>
        <td><span class="badge">${esc(p.categoria_nombre)}</span></td>
        <td class="celda-precio">${formatearPrecio(p.precio)}</td>
        <td class="celda-stock">${p.stock}</td>
        <td>
          <button class="btn-editar" data-id="${p.id}">${ICONO_EDITAR} Editar</button>
        </td>
      </tr>`;
    }).join("");
  }

  renderizarTabla(productos);

  tbody.addEventListener("click", e => {
    const btn = e.target.closest(".btn-editar");
    if (!btn) return;
    location.href = "formulario.html?id=" + encodeURIComponent(btn.dataset.id);
  });

  const estado = { texto: "", categoria: "todas" };

  function actualizarContador(visibles) {
    if (contador) contador.textContent = visibles;
  }

  function aplicar() {
    const filas = tbody.querySelectorAll("tr[data-id]");
    let visibles = 0;

    filas.forEach(fila => {
      const coincideCategoria = estado.categoria === "todas" || fila.dataset.categoria === estado.categoria;
      const coincideTexto = fila.dataset.nombre.includes(estado.texto);
      const visible = coincideCategoria && coincideTexto;
      fila.style.display = visible ? "" : "none";
      if (visible) visibles++;
    });

    let vacia = tbody.querySelector(".fila-estado:not(.error)");
    if (!filas.length) return;

    if (visibles === 0) {
      if (!vacia) {
        tbody.insertAdjacentHTML("beforeend", '<tr class="fila-estado"><td colspan="6">Ningún producto coincide con la búsqueda o el filtro.</td></tr>');
      }
    } else if (vacia) {
      vacia.remove();
    }

    actualizarContador(visibles);
  }

  if (inputBuscar) {
    inputBuscar.addEventListener("input", e => {
      estado.texto = e.target.value.trim().toLowerCase();
      aplicar();
    });
  }

  actualizarContador(tbody.querySelectorAll("tr[data-id]").length);
})
```
---
**Formulario.html**
```HTML
<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Commissioner:wght@100..900&family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Source+Code+Pro:ital,wght@0,200..900;1,200..900&display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="./style/base.css">
  <link rel="stylesheet" href="./style/formulario.css">
  <script src="./scripts/formulario.js" defer></script>
  <title>atelier / producto</title>
</head>

<body>
  <div class="pagina">
    <header class="barra-nav">
      <a href="./productos.html" class="volver">
        <svg width="1rem" height="1rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </svg>
        Volver a productos</a>
      <code class="ruta">/productos/nuevo</code>
    </header>

    <main class="contenido">
      <section class="encabezado">
        <h1>Nuevo producto</h1>
        <p>Completa los datos de la tabla productos. Al guardar o cancelar, regresas a la lista</p>
      </section>

      <form id="form-producto" novalidate>

        <div class="banner-error" id="banner-error" role="alert"></div>

        <div class="campo" data-error="El nombre es obligatorio.">
          <label for="nombre">Nombre<span class="req">*</span></label>
          <input type="text" placeholder="Ej. Mouse inalámbrico" name="nombre" id="nombre" required>
          <small class="ayuda">Obligatorio - texto corto visible en el catálogo</small>
        </div>

        <div class="campo" data-error="Selecciona una categoría.">
          <label for="categoria">Categoria<span class="req">*</span></label>
          <select name="categoria" id="categoria" required>
            <option value="">Selecciona una categoría</option>
          </select>
          <small class="ayuda">Relación con la tabla categorías (categoria_id)</small>
        </div>

        <div class="fila-doble">
          <div class="campo" data-error="Ingresa un precio válido.">
            <label for="precio">Precio<span class="req">*</span></label>
            <input type="number" name="precio" id="precio" step="0.01" min="0" placeholder="35000.00" required />
            <small class="ayuda">Decimal con 2 dígitos - numeric(12,2)</small>
          </div>

          <div class="campo" data-error="Ingresa un entero ≥ 0.">
            <label for="stock">Stock inicial<span class="req">*</span></label>
            <input type="number" name="stock" id="stock" step="1" min="0" value="0" required />
            <small class="ayuda">Entero ≥ 0 - por defecto 0</small>
          </div>

        </div>

        <div class="campo">
          <label for="descripcion">Descripción</label>
          <textarea name="descripcion" id="descripcion"
            placeholder="Ej. Inalámbrico, USB, 100 hojas (opcional)..."></textarea>
          <small class="ayuda">Opcional - puede quedar vacío (NULL)</small>
        </div>

        <div class="acciones">
          <button type="button" class="btn-cancelar" id="btn-cancelar">Cancelar</button>
          <button type="submit" class="btn-guardar" id="btn-guardar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 6L9 17l-5-5" />
            </svg>
            Guardar producto
          </button>
        </div>
      </form>
    </main>
  </div>
</body>

</html>
```

**Formulario.css**
```CSS
:root {
  --ancho-pagina: 50rem;

  --color-btn: var(--verde);
  --color-btn-hover: var(--verde-hover);
}

.encabezado {
  display: block;
  margin-bottom: 2rem;
}

.barra-nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1.125rem 2.25rem;
  border-bottom: 1px solid var(--borde-suave);
  flex-wrap: wrap;
}

.volver {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  text-decoration: none;
  color: var(--texto-2);
  font: 500 0.9rem var(--fuente-texto);
  transition: color 0.15s;
}

.volver:hover {
  color: var(--texto);
}

.ruta {
  font: 0.8rem var(--fuente-codigo);
  color: var(--texto-suave);
  background: var(--gris-footer);
  border: 1px solid var(--borde-suave);
  border-radius: 0.25rem;
  padding: 0.125rem 0.375rem;
}

.fila-doble {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: 1.25rem;
}

.campo {
  margin-bottom: 1.5rem;
}

.campo label {
  display: block;
  font: 600 0.875rem var(--fuente-texto);
  color: var(--texto);
  margin-bottom: 0.375rem;
}

.req {
  color: var(--rojo);
  margin-left: 0.125rem;
}

.campo input,
.campo select,
.campo textarea {
  width: 100%;
  border: 1px solid var(--borde);
  border-radius: 0.5rem;
  padding: 0.625rem 0.875rem;
  font: 0.9rem var(--fuente-texto);
  color: var(--texto);
  background: #fff;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.campo input::placeholder,
.campo textarea::placeholder {
  color: #9ca3af;
}

.campo input:focus,
.campo select:focus,
.campo textarea:focus {
  border-color: var(--verde);
  box-shadow: 0 0 0 3px rgba(27, 77, 62, 0.12);
}

.campo select {
  cursor: pointer;
  appearance: none;
  padding-right: 2.5rem;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.875rem center;
}

.campo textarea {
  resize: vertical;
  min-height: 6.5rem;
  line-height: 1.5;
}

.ayuda {
  display: block;
  font-size: 0.75rem;
  color: var(--texto-suave);
  margin-top: 0.375rem;
  line-height: 1.4;
}

.campo.invalido input,
.campo.invalido select {
  border-color: var(--rojo);
}

.campo.invalido .ayuda {
  color: var(--rojo);
}

.banner-error {
  display: none;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  font-size: 0.85rem;
  margin-bottom: 1.5rem;
  line-height: 1.5;
}

.banner-error.visible {
  display: block;
}

.acciones {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--borde-suave);
  margin-top: 0.5rem;
  flex-wrap: wrap;
}

.btn-cancelar {
  background: none;
  border: none;
  font: 500 0.9rem var(--fuente-texto);
  color: var(--texto-2);
  cursor: pointer;
  padding: 0.5rem 0;
}

.btn-cancelar:hover {
  color: var(--texto);
  text-decoration: underline;
}

.btn-guardar[disabled] {
  opacity: 0.6;
  cursor: wait;
}

@media (max-width: 43.75rem) {
  .fila-doble {
    grid-template-columns: 1fr;
  }

  .acciones {
    justify-content: center;
  }

  .btn-cancelar,
  .btn-guardar {
    flex: 1 1 auto;
    justify-content: center;
  }
}
```

**Formulario.js**
```JS
document.addEventListener("DOMContentLoaded", async () => {
  const form = document.getElementById("form-producto");
  const titulo = document.getElementById("titulo");
  const subtitulo = document.getElementById("subtitulo");
  const ruta = document.getElementById("ruta");
  const btnCancelar = document.getElementById("btn-cancelar");
  const btnGuardar = document.getElementById("btn-guardar");
  const bannerError = document.getElementById("banner-error");

  if (!form) {
    console.warn("No se encontró el formulario #form-producto"); 
    return; 
  }
  if (typeof obtenerProducto !== "function") {
    console.warn("No se cargó datosproductos.js"); 
    return;
  }

  const mostrarError = mensaje => {
    bannerError.textContent = mensaje;
    bannerError.classList.add("visible");
  };

  const ocultarError = () => {
    bannerError.classList.remove("visible");
  };

  const selectCategoria = document.getElementById("categoria");

  try {
    const categorias = await cargarCategorias();
    categorias.forEach(cat => {
      const opcion = document.createElement("option");
      opcion.value = cat.id;
      opcion.textContent = cat.nombre;
      selectCategoria.appendChild(opcion);
    });
  } catch (err) {
    mostrarError("No se pudieron cargar las categorías desde Supabase: " + err.message);
  }

  const params = new URLSearchParams(location.search);
  const idParam = params.get("id");
  let producto = null;

  if (idParam !== null) {
    try {
      producto = await obtenerProducto(idParam);
    } catch (err) {
      mostrarError("No se pudo consultar el producto: " + err.message);
    }
    if (!producto) {
      console.warn("No existe el producto id=" + idParam + ", abriendo como nuevo.");
    }
  }

  if (producto) {
    titulo.textContent = "Editar producto";
    subtitulo.textContent = "Actualiza los campos de la tabla productos. Al guardar o cancelar, regresas a la lista.";
    ruta.textContent = "/productos/" + producto.id + "/editar";

    form.nombre.value = producto.nombre;
    form.categoria.value = String(producto.categoria_id);
    form.precio.value = Number(producto.precio);
    form.stock.value = producto.stock;
    form.descripcion.value = producto.descripcion || "";
  }

  function validar() {
    let valido = true;

    form.querySelectorAll("input[required], select[required]").forEach(control => {
      const campo = control.closest(".campo");
      if (!campo) return;

      const lleno = control.value.trim() !== "";
      const numeroOk =
        control.type !== "number" ||
        (lleno && !isNaN(Number(control.value)) && Number(control.value) >= 0);

      const ok = lleno && numeroOk;
      campo.classList.toggle("invalido", !ok);

      const ayuda = campo.querySelector(".ayuda");
      if (ayuda) {
        if (!ok) {
          if (!ayuda.dataset.original) ayuda.dataset.original = ayuda.textContent;
          ayuda.textContent = campo.dataset.error || "Campo inválido.";
        } else if (ayuda.dataset.original) {
          ayuda.textContent = ayuda.dataset.original;
        }
      }

      if (!ok) valido = false;
    });

    return valido;
  }

  form.querySelectorAll("input, select, textarea").forEach(control => {
    control.addEventListener("input", () => {
      const campo = control.closest(".campo");
      if (!campo || !campo.classList.contains("invalido")) return;
      campo.classList.remove("invalido");
      const ayuda = campo.querySelector(".ayuda");
      if (ayuda && ayuda.dataset.original) ayuda.textContent = ayuda.dataset.original;
    });
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    ocultarError();

    if (!validar()) return;

    const datosFormulario = {
      nombre: form.nombre.value.trim(),
      categoria_id: Number(form.categoria.value),
      precio: Number(form.precio.value),
      stock: Number(form.stock.value),
      descripcion: form.descripcion.value.trim() || null
    };

    btnGuardar.disabled = true;

    try {
      if (producto) {
        await actualizarProducto(producto.id, datosFormulario);
      } else {
        await crearProducto(datosFormulario);
      }
      location.href = "productos.html";
    } catch (err) {
      console.error("Error al guardar en Supabase:", err);
      mostrarError("No se pudo guardar: " + err.message + ". Inténtalo de nuevo.");
      btnGuardar.disabled = false;
    }
  });

  if (btnCancelar) {
    btnCancelar.addEventListener("click", () => {
      location.href = "productos.html";
    });
  }
});
```

### 5. *Conectar con Supabase*. Utilice la URL del proyecto y la clave pública (publishable o anon). Muestre los productos guardados en la base de datos.
**JS conectando a Supabase**
```JS
const SUPABASE_URL = "https://xyclebzxwoqskjorhglo.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_G7yGokjTt5Thf5AWMY8c8A_67HJp8LB";

let cliente = null;

function conexion() {
  if (cliente) return cliente;

  if (!window.supabase) {
    throw new Error("No está cargada la librería @supabase/supabase-js. Agrega su <script> antes que datosproductos.js");
  }
  if (!SUPABASE_PUBLISHABLE_KEY.startsWith("sb")) {
    throw new Error("Falta configurar SUPABASE_PUBLISHABLE_KEY en datosproductos.js");
  }

  cliente = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  return cliente;
}

let cacheCategorias = null;

async function cargarCategorias() {
  if (cacheCategorias) return cacheCategorias;

  const { data, error } = await conexion()
    .from("categorias")
    .select("id, nombre")
    .order("id");

  if (error) throw error;
  cacheCategorias = data;
  return data;
}

async function cargarProductos() {
  const { data, error } = await conexion()
    .from("productos")
    .select(`
    id,
    nombre,
    categoria_id,
    precio,
    stock,
    descripcion,
    imagen_url,
    categorias ( nombre )
    `)
    .order("id", { ascending: true });

  if (error) throw error;

  return data.map(p => ({
    id: p.id,
    nombre: p.nombre,
    categoria_id: p.categoria_id,
    precio: Number(p.precio),
    stock: p.stock,
    descripcion: p.descripcion,
    imagen_url: p.imagen_url,
    categoria_nombre: p.categorias ? p.categorias.nombre : "-"
  }));
}

async function obtenerProductos(id) {
  const { data, error } = await conexion()
    .from("productos")
    .select("id, nombre, categoria_id, precio, stock, descripcion, imagen_url")
    .eq("id", Number(id))
    .maybeSingle();

  if (error) throw error;
  return data;
}

async function crearProducto(datos) {
  const { data, error } = await conexion()
    .from("productos")
    .insert({
      nombre: datos.nombre,
      categoria_id: datos.categoria_id,
      precio: datos.precio,
      stock: datos.stock,
      descripcion: datos.descripcion || null
    })
    .select("id")
    .single()

  if (error) throw error;
  return data;
}

async function actualizarProducto(id, datos) {
  const CAMPOS_PERMITIDOS = ["nombre", "categoria_id", "precio", "stock", "descripcion"];

  const cambios = {};
  for (const campo of CAMPOS_PERMITIDOS) {
    if (datos[campo] !== undefined) {
      cambios[campo] = datos[campo];
    }
  }

  if (Object.keys(cambios).length === 0) {
    throw new Error(
      "actualizarProductos: no se especificó ningún campo para actualizar. " +
      "Envía al menos uno de: " + CAMPOS_PERMITIDOS.join(", ") + "."
    );
  }

  if (id === undefined || id === null || Number.isNaN(Number(id))) {
    throw new Error("actualizaProducto: falta un id de producto válido.");
  }

  const { error } = await conexion()
    .from("productos")
    .update(cambios)
    .eq("id", Number(id));

  if (error) throw error;
}

function formatearPrecio(n) {
  return "$" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
```

**HTML conectando a Supabase**
```HTML
<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Commissioner:wght@100..900&family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Source+Code+Pro:ital,wght@0,200..900;1,200..900&display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="./style/base.css">
  <link rel="stylesheet" href="./style/index.css">
  <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
  <script src="./scripts/datosproductos.js" defer></script>
  <script src="./scripts/index.js" defer></script>
  <title>atelier</title>
</head>

<body>
  <div class="pagina">
    <header class="topbar">
      <a href="#" class="logo">
        <strong>atelier.</strong>
        <i></i>
        <span>/ inicio</span>
      </a>
      <nav class="menu">
        <a href="#" class="activo">Inicio</a>
        <a href="./productos.html">Productos</a>
        <a href="./formulario.html">Nuevo producto</a>
      </nav>
    </header>

    <main class="contenido">

      <section class="encabezado">
        <div>
          <h1>Catálogo de productos</h1>
          <p>Explora los productos disponibles por categoría o pasa a la vista de tabla para administrar el inventario
          </p>
        </div>
        <a href="./productos.html" class="btn-principal">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" />
          </svg>
          Administrar tabla
        </a>
      </section>

      <section class="herramientas">
        <div class="filtros">
          <button class="pill activa" data-filtro="todos">Todos (...)</button>
        </div>
        <div class="buscador">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.5" y2="16.5" />
          </svg>
          <input type="text" id="buscar" placeholder="Buscar producto..." />
        </div>
      </section>

      <section class="rejilla" id="rejilla"></section>
    </main>
  </div>
</body>

</html>
```

**JS (index) mostrando productos**
```JS
'use strict'

document.addEventListener("DOMContentLoaded", async () => {
  const rejilla = document.getElementById("rejilla");
  const contenedorFiltros = document.querySelector(".filtros");
  const inputBuscar = document.getElementById("buscar");

  if (!rejilla) console.warn("index.js: no existe #rejilla");
  if (!contenedorFiltros) console.warn("index.js: no existe .filtros");

  const estado = { filtro: "todos", texto: "" };
  let productos = [];
  const nombreCategoriaPorId = new Map();

  const normalizar = (s) =>
    (s ?? "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();


  const formatearPrecio =
    (valor) => "$" + Number(valor ?? 0).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const nombreCategoria = (producto) =>
    nombreCategoriaPorId.get(String(producto.categoria_id)) ?? "Sin categoría";

  try {
    const categorias = await cargarCategorias();
    (categorias ?? []).forEach((c) => nombreCategoriaPorId.set(String(c.id), c.nombre));
  } catch (error) {
    console.error("index.js: no se pudieron cargar las categorías:", error);
  }

  try {
    rejilla.innerHTML = '<p class="mensaje-estado">Cargando productos...</p>';
    productos = (await cargarProductos()) ?? [];
  } catch (error) {
    console.error("index.js: no se pudieron cargar los productos:", error);
    rejilla.innerHTML =
      '<p class="mensaje-estado error">No se pudieron cargar los productos. ' + "Revisa la conexión con Supabase y consola (F12) para el detalle.</p>";
    return;
  }

  function construirFiltros() {
    const conteoPorFiltro = new Map();

    productos.forEach((p) => {
      const nombre = p.categoria_nombre && p.categoria_nombre !== "-"
        ? p.categoria_nombre
        : nombreCategoria(p);
      const filtro = normalizar(nombre);
      conteoPorFiltro.set(filtro, (conteoPorFiltro.get(filtro) ?? 0) + 1);
    });

    const filtrosUnicos = [...conteoPorFiltro.keys()];
    const total = productos.length;

    contenedorFiltros.innerHTML = "";

    const btnTodos = document.createElement("button");
    btnTodos.className = "pill activa";
    btnTodos.dataset.filtro = "todos";
    btnTodos.textContent = `Todos ${total}`;
    contenedorFiltros.appendChild(btnTodos);

    filtrosUnicos.forEach((filtro) => {
      const btn = document.createElement("button");
      btn.className = "pill";
      btn.dataset.filtro = filtro;
      const bonito = filtro.charAt(0).toUpperCase() + filtro.slice(1);
      btn.textContent = `${bonito} (${conteoPorFiltro.get(filtro)})`;
      contenedorFiltros.appendChild(btn);
    });
  }

  function crearTarjeta(p) {
    const nombre = p.categoria_nombre && p.categoria_nombre !== "-"
      ? p.categoria_nombre
      : nombreCategoria(p);
    const art = document.createElement("article");
    art.className = "tarjeta";
    art.dataset.categoria = normalizar(nombre);
    art.dataset.nombre = normalizar(`${p.nombre ?? ""} ${p.descripcion ?? ""}`);

    if (p.imagen_url) {
      const img = document.createElement("img");
      img.src = p.imagen_url;
      img.alt = p.nombre ?? "";
      img.loading = "lazy";
      art.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "imagen-placeholder";
      placeholder.textContent = (p.nombre ?? "?").charAt(0).toUpperCase();
      art.appendChild(placeholder);
    }

    const cuerpo = document.createElement("div");
    cuerpo.className = "tarjeta-cuerpo";

    const filaSuperior = document.createElement("div");
    filaSuperior.className = "fila-superior";
    filaSuperior.innerHTML = `
      <span class="chip"></span>
      <span class="numero">#${p.id}</span>
      `;
    filaSuperior.querySelector(".chip").textContent = nombre;
    cuerpo.appendChild(filaSuperior);

    const h3 = document.createElement("h3");
    h3.textContent = p.nombre ?? "(sin nombre)";
    cuerpo.appendChild(h3);

    if (p.descripcion) {
      const det = document.createElement("p");
      det.className = "detalle";
      det.textContent = p.descripcion;
      cuerpo.appendChild(det);
    }

    cuerpo.insertAdjacentHTML("beforeend", "<hr>");

    const filaInferior = document.createElement("div");
    filaInferior.className = "fila-inferior";
    filaInferior.innerHTML = `
      <div>
        <p class="precio"></p>
        <p class="stock">${p.stock ?? 0} en stock</p>
      </div>
      <a class="btn-editar" href="./formulario.html?id=${encodeURIComponent(p.id)}">Editar</a>
    `;
    filaInferior.querySelector(".precio").textContent = formatearPrecio(p.precio);
    cuerpo.appendChild(filaInferior);

    art.appendChild(cuerpo);
    return art;
  }

  function renderizarTarjetas() {
    rejilla.innerHTML = "";
    productos.forEach((p) => rejilla.appendChild(crearTarjeta(p)));
  }

  function aplicar() {
    const visibles = rejilla.querySelectorAll(".tarjeta").lenght;

    rejilla.querySelectorAll(".tarjeta").forEach((t) => {
      const porCategoria =
        estado.filtro === "todos" || t.dataset.categoria === estado.filtro;
      const porTexto = t.dataset.nombre.includes(estado.texto);
      t.style.display = porCategoria && porTexto ? "" : "none";
    });

    let mensaje = rejilla.querySelector(".mensaje-estado");
    const algunaVisible = [...rejilla.querySelectorAll(".tarjeta")]
      .some((t) => t.style.display !== "none");

    if (!algunaVisible && visibles > 0) {
      if (!mensaje) {
        mensaje = document.createElement("p");
        mensaje.className = "mensaje-estado";
        rejilla.appendChild(mensaje);
      }
      mensaje.textContent = "No hay productos que coincidan con el filtro o la búsqueda.";
    } else if (mensaje) {
      mensaje.remove();
    }
  }

  contenedorFiltros.addEventListener("click", (e) => {
    const pill = e.target.closest("pill");
    if (!pill || !pill.dataset.filtro) return;

    contenedorFiltros
      .querySelectorAll(".pill")
      .forEach((p) => p.classList.remove("activa"));
    pill.classList.add("activa");

    estado.filtro = pill.dataset.filtro;
    aplicar();
  });

  if (inputBuscar) {
    inputBuscar.addEventListener("input", (e) => {
      estado.texto = e.target.value.trim().toLowerCase();
      aplicar();
    });
  }

  construirFiltros();
  renderizarTarjetas();
});
```

### 6. *Agregar productos*. Permita guardar un producto con nombre, descripción, precio, stock y categoría; compruebe que aparece en la lista.
1. ![Nuevo producto](./asset/20261210_19h55m07s_grim.png)
2. ![Ingresa información nuevo producto](./asset/20261210_23h27m55s_grim.png)
3. ![Confirmación producto creado](./asset/20261210_23h28m36s_grim.png)
4. ![Producto creado en tabla](./asset/20261210_23h29m04s_grim.png)
5. ![Producto en entidad Supabase](./asset/20261210_23h30m02s_grim.png)

### 7. *Editar y eliminar productos*. Permita cambiar los datos de un producto y eliminarlo previa confirmación.
**Editar**
1. ![Edición producto](./asset/20261210_23h37m24s_grim.png)
2. ![Confirmación producto editado](./asset/20261210_23h38m05s_grim.png)
3. ![Producto editado en tabla](./asset/20261210_23h38m30s_grim.png)
4. ![Producto editado en entidad Supabase](./asset/20261210_23h39m05s_grim.png)

**Eliminar**

1. ![Confirmación desea eliminar producto](./asset/20261210_23h44m56s_grim.png)
2. ![Confirmación producto eliminado](./asset/20261210_23h45m04s_grim.png)
3. ![Producto eliminado en tabla](./asset/20261210_23h45m13s_grim.png)
4. ![Producto eliminado en tabla](./asset/20261210_23h45m25s_grim.png)

### 8. *Entregar y sustentar*. Entregue los archivos de la aplicación, el dibujo de las tablas y el boceto. Demuestre cómo lista, registra, edita y elimina productos; explique la conexión.
**Conexión**
```JS
const SUPABASE_URL = "https://xyclebzxwoqskjorhglo.supabase.co"; // Define la url del proyecto en Supabase a la cual se va a conectar
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_G7yGokjTt5Thf5AWMY8c8A_67HJp8LB"; // Clave pública de bajo privilegio que permite conectarse a la base de datos y al ser legible fácilmente solo llega hasta donde lo permite la seguridad RLS

let cliente = null; // declara la variable cliente como let porque el valor de esta no es constante y la comienza con un valor "null"

function conexion() {
  if (cliente) return cliente; // verifica si cliente tiene algún valor y regresa esta información

  if (!window.supabase) { // si no hay conexión a supabase por medio del script de conexión a supabase para html lanza un error con esta información
    throw new Error("No está cargada la librería @supabase/supabase-js. Agrega su <script> antes que datosproductos.js");
  }
  if (!SUPABASE_PUBLISHABLE_KEY.startsWith("sb")) { //verifica si la clave pública está bien configurada
    throw new Error("Falta configurar SUPABASE_PUBLISHABLE_KEY en datosproductos.js");
  }

  cliente = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY); // crea la conexión a Supabase y regresa el valor de cliente a la variable
  return cliente;
}
```

**Lista productos**

***Cargar entidad "categorias"***
```JS
let cacheCategorias = null; // Crea la variable con valor "null"

async function cargarCategorias() { // Crea la función asíncrona para cargar la entidad "categorias" de Supabase
  if (cacheCategorias) return cacheCategorias; // Verifica si cacheCategorias tiene algún valor y regresa esta información

  const { data, error } = await conexion() // Crea un objeto con las propiedades "data" y "error" destructurados, los cuales tendrán los valores que regrese la conexión con la entidad "categorias" de Supabase
    .from("categorias")
    .select("id, nombre") // Le indica a la conexión que solo requiere la información de los atributos "id" y "nombre"
    .order("id"); // Ordena la data en ascendente por número de "id"

  if (error) throw error; // Si hay un error interrumpir la función
  cacheCategorias = data; // Asigna la data a la variable cacheCategorias
  return data; // Regresa "data" al finalizar la función
}
```

***Cargar entidad "productos"***
```JS
async function cargarProductos() { // Crea la función asíncrona para cargar la entidad "productos" de Supabase
  const { data, error } = await conexion() // Crea un objeto con las propiedades "data" y "error" destructurados, los cuales tendrán los valores que regrese la conexión con la entidad "productos" de Supabase
    .from("productos")
    .select(`
    id,
    nombre,
    categoria_id,
    precio,
    stock,
    descripcion,
    imagen_url,
    categorias ( nombre )
    `) // Selecciona los atributos indicados
    .order("id", { ascending: true }); // Ordena la data en ascendente por número de "id"

  if (error) throw error; // Si hay un error interrumpir la función

  return data.map(p => ({ // Al finalizar la función regresa la variable data como objeto asignándole a las propiedades el valor obtenido en cada atributo de la entidad
    id: p.id,
    nombre: p.nombre,
    categoria_id: p.categoria_id,
    precio: Number(p.precio),
    stock: p.stock,
    descripcion: p.descripcion,
    imagen_url: p.imagen_url,
    categoria_nombre: p.categorias ? p.categorias.nombre : "-"
  }));
}
```

***Cargar producto(id)***
```JS
async function obtenerProducto(id) { // Crea función asincrónica para obtener la data de un producto en específico por medio de su "id"
  const { data, error } = await conexion() // Crea un objeto con las propiedades "data" y "error" destructurados, los cuales tendrán los valores que regrese la conexión con la entidad "productos" y la fila del id indicado de Supabase 
    .from("productos")
    .select("id, nombre, categoria_id, precio, stock, descripcion, imagen_url")
    .eq("id", Number(id)) // Luego de seleccionar los atributos que quiere le indica que deben ser equivalentes al "id" indicado al ingresado en el parámetro de la función
    .maybeSingle(); // Indica que regrese un elemento y no un array, si no regresa nada no indica error sino "null"

  if (error) throw error; // Si hay un error interrumpir la función
  return data; // Regresa la data del producto especificado por el "id"
}
```
---
**Registra productos**
```JS
async function crearProducto(datos) { // Crea la función asincrónica para la creación de un producto nuevo en la entidad "productos" de Supabase
  const { data, error } = await conexion() // Crea un objeto con las propiedades "data" y "error" destructurados, los cuales tendrán los valores que regrese la conexión con la entidad "productos" y la fila del id indicado de Supabase 
    .from("productos") 
    .insert({ // Inserta el objeto con las propiedades y sus valores, los cuales son ingresados desde el parámetro de la función
      nombre: datos.nombre,
      categoria_id: datos.categoria_id,
      precio: datos.precio,
      stock: datos.stock,
      descripcion: datos.descripcion || null, // Permite que la propiedad "descripcion" tenga dos opciones, cumple con el valor NULL del atributo en Supabase 
      imagen_url: datos.imagen_url || null // Permite que la propiedad "imagen_url" tenga dos opciones, cumple con el valor NULL del atributo en Supabase
    })
    .select("id") // Recupera el "id" que se acaba de crear con el producto
    .single() // Espera que se regrese solamente una fila

  if (error) throw error; // Si hay un error interrumpir la función
  return data; // Regresa la data del producto creado
}
```
---
**Edita productos**
```JS
async function actualizarProducto(id, datos) { // Crea la función asincrónica para la creación de un producto nuevo en la entidad "productos" de Supabase
  const CAMPOS_PERMITIDOS = ["nombre", "categoria_id", "precio", "stock", "descripcion", "imagen_url"]; // Crea un array con los valores que pueden ser modificados en la entidad "productos" al editar una fila

  const cambios = {}; // Crea un objeto vacío
  for (const campo of CAMPOS_PERMITIDOS) { // Crea la variable campos iterando los valores de CAMPOS_PERMITIDOS
    if (datos[campo] !== undefined) { // Si los datos ingresados por parámetro de la función en su key equivalente a un valor de CAMPOS_PERMITIDOS es diferente a "undefined" le asigna ese valor al objeto "cambios"
      cambios[campo] = datos[campo];
    }
  }

  if (Object.keys(cambios).length === 0) { // Si la lectura de longitud del objeto "cambios" regresa 0 envía el error indicado e interrumpe la función
    throw new Error(
      "actualizarProductos: no se especificó ningún campo para actualizar. " +
      "Envía al menos uno de: " + CAMPOS_PERMITIDOS.join(", ") + "."
    );
  }

  if (id === undefined || id === null || Number.isNaN(Number(id))) { // Si "id" es igual a "undefined", o "null", o no es un número lanza el error indicado e interrumpe la función 
    throw new Error("actualizaProducto: falta un id de producto válido."); // Si hay un error interrumpir la función
  }

  const { error } = await conexion() // Crea un objeto con la propiedad "error" destructurado al conectarse con Supabase
    .from("productos")
    .update(cambios) // Indica a Supabase que la función es "Update" con los datos del objeto "cambios"
    .eq("id", Number(id)); // Asegura que la información ingresada por "cambios" se actualice en el "id" indicado en el parámetro de la función

  if (error) throw error; // Si hay un error interrumpir la función
}
```
---
**Elimina productos**
```JS
async function eliminarProducto(id) { // Crea la función asincrónica para la creación de un producto nuevo en la entidad "productos" de Supabase
  if (id === undefined || id === null || Number.isNaN(Number(id))) {
    throw new Error("eliminarProducto: falta un id de producto válido."); // Si hay un error interrumpir la función
  }

  const { error } = await conexion() // Crea un objeto con la propiedad "error" destructurado al conectarse con Supabase
    .from('productos')
    .delete() // Indica que la función a cumplir es "Delete"
    .eq("id", Number(id)); // Asegura que se elimine el producto con el "id" indicado en el parámetro de la función

  if (error) throw error; // Si hay un error interrumpir la función
}
```
