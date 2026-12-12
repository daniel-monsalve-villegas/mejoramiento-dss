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
    if (!filas.length) return;
    let visibles = 0;

    filas.forEach(fila => {
      const coincideCategoria = estado.categoria === "todas" || fila.dataset.categoria === estado.categoria;
      const coincideTexto = fila.dataset.nombre.includes(estado.texto);
      const visible = coincideCategoria && coincideTexto;
      fila.style.display = visible ? "" : "none";
      if (visible) visibles++;
    });

    const vacia = tbody.querySelector(".fila-estado:not(.error)");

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

  if (selectCategoria) {
    selectCategoria.addEventListener("change", () => {
      estado.categoria = selectCategoria.value;
      aplicar();
    });
  }

  actualizarContador(tbody.querySelectorAll("tr[data-id]").length);
})
