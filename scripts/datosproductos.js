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

async function crearCategoria(nombre) {
  const nombreLimpio = nombre.trim();

  if (!nombreLimpio) {
    throw new Error("crearCategoria: falta el nombre de la categoria");
  }

  const { data, error } = await conexion()
    .from("categorias")
    .insert({ nombre: nombreLimpio })
    .select("id, nombre")
    .single();

  if (error) throw error;

  cacheCategorias = null;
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

async function obtenerProducto(id) {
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
      descripcion: datos.descripcion || null,
      imagen_url: datos.imagen_url || null
    })
    .select("id")
    .single()

  if (error) throw error;
  return data;
}

async function actualizarProducto(id, datos) {
  const CAMPOS_PERMITIDOS = ["nombre", "categoria_id", "precio", "stock", "descripcion", "imagen_url"];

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

async function eliminarProducto(id) {
  if (id === undefined || id === null || Number.isNaN(Number(id))) {
    throw new Error("eliminarProducto: falta un id de producto válido.");
  }

  const { error } = await conexion()
    .from('productos')
    .delete()
    .eq("id", Number(id));

  if (error) throw error;
}

function formatearPrecio(n) {
  return "$" + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
