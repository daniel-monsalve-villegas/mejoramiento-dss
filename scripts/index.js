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
