document.addEventListener("DOMContentLoaded", async () => {
  const form = document.getElementById("form-producto");
  const titulo = document.getElementById("titulo");
  const subtitulo = document.getElementById("subtitulo");
  const ruta = document.getElementById("ruta");
  const btnCancelar = document.getElementById("btn-cancelar");
  const btnGuardar = document.getElementById("btn-guardar");
  const btnEliminar = document.getElementById("btn-eliminar");
  const bannerError = document.getElementById("banner-error");
  const inputImagen = document.getElementById("imagen_url");

  const modalFondo = document.getElementById("modal-resultado");
  const modalTitulo = document.getElementById("modal-titulo");
  const modalMensaje = document.getElementById("modal-mensaje");
  const modalIcono = document.getElementById("modal-icono")
  const modalAceptar = document.getElementById("modal-aceptar");

  const confirmarFondo = document.getElementById("modal-confirmar");
  const confirmarMensaje = document.getElementById("confirmar-mensaje");
  const btnConfirmarSi = document.getElementById("btn-confirmar-si");
  const btnConfirmarNo = document.getElementById("btn-confirmar-no");

  const selectCategoria = document.getElementById("categoria");
  const campoCategoriaNueva = document.getElementById("campo-categoria-nueva");
  const inputCategoriaNueva = document.getElementById("categoria-nueva");

  const VALOR_NUEVA_CATEGORIA = "__nueva__";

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

  function mostrarResultado(tipo) {
    if (!modalFondo) return;

    const config = {
      creado: {
        titulo: "Producto creado",
        mensaje: "El producto se agregó correctamente al catálogo.",
        icono: "+"
      },
      modificado: {
        titulo: "Producto modificado",
        mensaje: "Los cambios se guardaron correctamente.",
        icono: "✓"
      },
      eliminado: {
        titulo: "Producto eliminado",
        mensaje: "El producto se quitó del catálogo.",
        icono: "×"
      }
    }[tipo];

    if (!config) return;

    modalTitulo.textContent = config.titulo;
    modalMensaje.textContent = config.mensaje;
    modalIcono.textContent = "";
    const sello = document.createElement("span");
    sello.textContent = config.icono;
    modalIcono.appendChild(sello);
    modalIcono.classList.toggle("eliminado", tipo === "eliminado");

    modalFondo.hidden = false;
    modalAceptar.focus();
  }

  function cerrarResultado() {
    if (modalFondo) modalFondo.hidden = true;
    location.href = "productos.html";
  }

  if (modalFondo) {
    modalAceptar.addEventListener("click", cerrarResultado);

    modalFondo.addEventListener("click", e => {
      if (e.target === modalFondo) cerrarResultado();
    });

    document.addEventListener("keydown", e => {
      if (modalFondo.hidden) return;
      if (e.key === "Escape") cerrarResultado();
    });
  }

  function abrirConfirmacion(nombreProducto) {
    return new Promise(resolver => {
      if (!confirmarFondo) {
        resolver(false);
        return;
      }
      confirmarMensaje.textContent =
        "¿Eliminar \"" + nombreProducto + "\" definitivamente? Esta acción no se puede deshacer.";

      const aceptar = () => { limpiar(); resolver(true); }
      const rechazar = () => { limpiar(); resolver(false); }

      function limpiar() {
        confirmarFondo.hidden = true;
        btnConfirmarSi.removeEventListener("click", aceptar);
        btnConfirmarNo.removeEventListener("click", rechazar);
        confirmarFondo.removeEventListener("click", enFondo);
        document.removeEventListener("keydown", enTecla);
      }

      function enFondo(e) {
        if (e.target === confirmarFondo) rechazar();
      }

      function enTecla(e) {
        if (e.key === "Escape") rechazar();
      }

      btnConfirmarSi.addEventListener("click", aceptar);
      btnConfirmarNo.addEventListener("click", rechazar);
      confirmarFondo.addEventListener("click", enFondo);
      document.addEventListener("keydown", enTecla);

      confirmarFondo.hidden = false;
      btnConfirmarNo.focus();
    });
  }

  const params = new URLSearchParams(location.search);
  const idParam = params.get("id");
  const esEdicion = idParam !== null;
  let producto = null;

  if (esEdicion) {
    titulo.textContent = "Editar producto";
    subtitulo.textContent = "Actualiza los campos de la tabla productos. Al guardar o cancelar, regresas a la lista.";
  }

  const requeridosOriginales = [...form.querySelectorAll("input[required], select[required]")];

  if (esEdicion) {
    requeridosOriginales.forEach(control => { control.required = false; });
    form.querySelectorAll(".req").forEach(asterisco => { asterisco.hidden = true; });
  }

  if (btnCancelar) {
    btnCancelar.addEventListener("click", () => {
      location.href = "productos.html";
    });
  }

  function marcar(campo, ok) {
    campo.classList.toggle("invalido", !ok);
    const ayuda = campo.querySelector(".ayuda");
    if (ayuda) {
      if (!ok) {
        if (!ayuda.dataset.original) ayuda.dataset.original = ayuda.textContent;
        ayuda.textContent = campo.dataset.error || "Campo inválido";
      } else if (ayuda.dataset.original) {
        ayuda.textContent = ayuda.dataset.original;
      }
    }
  }

  function validarImagen() {
    const campoImagen = inputImagen.closest(".campo");
    if (!campoImagen) return true;

    const texto = inputImagen.value.trim();
    const imagenOk = texto === "" || /^https?:\/\/\S+$/.test(texto);

    marcar(campoImagen, imagenOk);
    return imagenOk;
  }

  function validar() {
    let valido = true;

    if (!esEdicion) {
      form.querySelectorAll("input[required], select[required]").forEach(control => {
        const campo = control.closest(".campo");
        if (!campo) return;

        if (control.id === "categoria") return;

        const lleno = control.value.trim() !== "";
        const numeroOk =
          control.type !== "number" ||
          (lleno && !isNaN(Number(control.value)) && Number(control.value) >= 0);

        const ok = lleno && numeroOk;
        marcar(campo, ok);
        if (!ok) valido = false;
      });

      const campoSelect = selectCategoria.closest(".campo");
      if (campoSelect) {
        const esNueva = selectCategoria.value === VALOR_NUEVA_CATEGORIA;
        const nombreNuevo = inputCategoriaNueva ? inputCategoriaNueva.value.trim() : "";
        const ok = esNueva ? nombreNuevo !== "" : selectCategoria.value !== "";
        marcar(campoSelect, ok);
        if (!ok) valido = false;

        if (esNueva && inputCategoriaNueva) {
          const campoNuevo = inputCategoriaNueva.closest(".campo");
          if (campoNuevo) marcar(campoNuevo, nombreNuevo !== "");
          if (nombreNuevo === "") valido = false;
        }
      }

      if (inputImagen && !validarImagen()) valido = false;
      return valido;
    }

    let algunoLleno = false;

    requeridosOriginales.forEach(control => {
      const campo = control.closest(".campo");
      if (!campo) return;

      const lleno = control.value.trim() !== "";

      if (!lleno) {
        marcar(campo, true);
        return;
      }

      algunoLleno = true;

      let ok = true;
      if (control.type === "number") {
        ok = !isNaN(Number(control.value)) && Number(control.value) >= 0;
      }
      marcar(campo, ok);
      if (!ok) valido = false;
    });

    if (inputImagen && !validarImagen()) valido = false;

    if (!algunoLleno && !inputImagen) {
      mostrarError("Completa al menos un campo para guardar los cambios");
      valido = false;
    }

    return valido;
  }

  form.querySelectorAll("input, select, textarea").forEach(control => {
    control.addEventListener("input", () => {
      const campo = control.closest(".campo");
      if (!campo || !campo.classList.contains("invalido")) return;
      if (control.id === "imagen_url" &&
        !/^https?:\/\/\S*$/.test(control.value.trim())) return;
      campo.classList.remove("invalido");
      const ayuda = campo.querySelector(".ayuda");
      if (ayuda && ayuda.dataset.original) ayuda.textContent = ayuda.dataset.original;
    });
  });

  if (selectCategoria && campoCategoriaNueva && inputCategoriaNueva) {
    selectCategoria.addEventListener("change", () => {
      const esNueva = selectCategoria.value === VALOR_NUEVA_CATEGORIA;
      campoCategoriaNueva.hidden = !esNueva;

      if (esNueva) {
        inputCategoriaNueva.value = "";
        inputCategoriaNueva.focus();
      }
    });

    inputCategoriaNueva.addEventListener("input", () => {
      const campoNuevo = inputCategoriaNueva.closest(".campo");
      if (!campoNuevo || !campoNuevo.classList.contains("invalido")) return;
      if (inputCategoriaNueva.value.trim() === "") return;
      campoNuevo.classList.remove("invalido");
      const ayuda = campoNuevo.querySelector(".ayuda");
      if (ayuda && ayuda.dataset.original) ayuda.textContent = ayuda.dataset.original;
    });
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    ocultarError();

    if (esEdicion && !producto) {
      mostrarError("El producto no pudo cargarse desde Supabase, así que no es seguro guardar. Revisa la conexión o vuelve a la tabla.");
      return;
    }

    if (!validar()) return;

    let datosFormulario;

    if (producto) {
      datosFormulario = {
        nombre: form.nombre.value.trim() || producto.nombre,
        categoria_id: form.categoria.value !== "" ? Number(form.categoria.value) : producto.categoria_id,
        precio: form.precio.value !== "" ? Number(form.precio.value) : Number(producto.precio),
        stock: form.stock.value !== "" ? Number(form.stock.value) : producto.stock,
        descripcion: form.descripcion.value.trim() || null,
        imagen_url: inputImagen ? (inputImagen.value.trim() || null) : undefined
      };
    } else {
      let categoriaId = Number(form.categoria.value);

      if (form.categoria.value === VALOR_NUEVA_CATEGORIA) {
        try {
          const nueva = await crearCategoria(inputCategoriaNueva.value.trim());
          categoriaId = nueva.id;
        } catch (err) {
          console.error("Error al crear la categoria:", err);
          if (err.code === "23505" || /duplicate|unique/i.test(err.message)) {
            mostrarError("Esa categoría ya existe: elígela en la lista desplegable.");
          } else {
            mostrarError("No se pudo crear la categoría: " + err.message);
          }
          return;
        }
      }

      datosFormulario = {
        nombre: form.nombre.value.trim(),
        categoria_id: categoriaId,
        precio: Number(form.precio.value),
        stock: Number(form.stock.value),
        descripcion: form.descripcion.value.trim() || null,
        imagen_url: inputImagen ? (inputImagen.value.trim() || null) : undefined
      };
    }

    btnGuardar.disabled = true;

    try {
      if (producto) {
        await actualizarProducto(producto.id, datosFormulario);
        mostrarResultado("modificado");
      } else {
        await crearProducto(datosFormulario);
        mostrarResultado("creado");
      }
    } catch (err) {
      console.error("Error al guardar en Supabase:", err);
      mostrarError("No se pudo guardar: " + err.message + ". Inténtalo de nuevo.");
      btnGuardar.disabled = false;
    }
  });

  if (btnEliminar) {
    btnEliminar.hidden = !esEdicion;

    btnEliminar.addEventListener("click", async () => {
      if (!producto) {
        mostrarError("No se pudo confirmar el producto a eliminar. Revisa la conexión.");
        return;
      }

      const confirmado = await abrirConfirmacion(producto.nombre);
      if (!confirmado) return;

      btnEliminar.disabled = true;

      try {
        await eliminarProducto(producto.id);
        mostrarResultado("eliminado");
      } catch (err) {
        console.error("Error al eliminar en Supabase:", err);
        mostrarError("No se pudo eliminar: " + err.message);
        btnEliminar.disabled = false;
      }
    });
  }

  try {
    const categorias = await cargarCategorias();
    categorias.forEach(cat => {
      const opcion = document.createElement("option");
      opcion.value = cat.id;
      opcion.textContent = cat.nombre;
      selectCategoria.appendChild(opcion);
    });

    const opcionNueva = document.createElement("option");
    opcionNueva.value = VALOR_NUEVA_CATEGORIA;
    opcionNueva.textContent = "+ Crear nueva categoría...";
    selectCategoria.appendChild(opcionNueva);
  } catch (err) {
    mostrarError("No se pudieron cargar las categorías desde Supabase: " + err.message);
  }

  if (esEdicion) {
    try {
      producto = await obtenerProducto(idParam);
    } catch (err) {
      mostrarError("No se pudo consultar el producto: " + err.message);
    }
    if (!producto) {
      console.warn("No existe el producto id=" + idParam + ".");
    }
  }

  if (producto) {
    ruta.textContent = "/productos/" + producto.id + "/editar";

    form.nombre.value = producto.nombre;
    form.categoria.value = String(producto.categoria_id);
    form.precio.value = Number(producto.precio);
    form.stock.value = producto.stock;
    form.descripcion.value = producto.descripcion || "";
    if (inputImagen) {
      inputImagen.value = producto.imagen_url || "";
    }
  }
});
