#!/usr/bin/env node
/**
 * Sube las fotos de tus productos a Finangher por la web, como lo haría una
 * persona: abre cada producto en «Mi catálogo», adjunta su foto en «Cambiar
 * imagen» y comprueba que la foto se vea. No usa claves de acceso ni llamadas
 * directas: solo clics, adjuntar archivos y leer lo que la pantalla muestra.
 *
 * Entrada:
 *   --fotos      carpeta con las fotos originales (JPG, PNG o WebP) y el archivo
 *                mapa-fotos.csv, con las columnas «producto» y «archivo», que el
 *                dueño revisó.
 *   --catalogo   el texto de «Mi catálogo › Más acciones › Copiar catálogo»,
 *                pegado tal cual en un archivo (.md o .txt). De ahí salen el
 *                nombre y el enlace de cada producto. Trae costos y precios: se
 *                queda en tu computadora.
 *
 * Uso:
 *   node subir-fotos.mjs --fotos=<carpeta> --catalogo=<archivo>                     simulación
 *   node subir-fotos.mjs --fotos=<carpeta> --catalogo=<archivo> --apply --limit=3   piloto de 3
 *   node subir-fotos.mjs --fotos=<carpeta> --catalogo=<archivo> --apply             el resto
 *   node subir-fotos.mjs --fotos=<carpeta> --catalogo=<archivo> --apply --rehacer   vuelve a subir las ya subidas
 *
 * Opciones:
 *   --mapa=<archivo.csv>   por defecto <carpeta>/mapa-fotos.csv
 *   --negocio="Nombre"     se detiene si el negocio activo no muestra ese nombre
 *   --base-url=<url>       por defecto https://finangher.com
 *   --cdp=<url>            se conecta a un Chrome que abriste tú (ver la referencia)
 *   --usuario=… --clave=…  solo para pruebas en tu computadora (localhost);
 *                          en finangher.com el inicio de sesión lo haces tú, a mano.
 *
 * Abre Google Chrome con un perfil propio (perfil-chrome/, dentro de la carpeta
 * de fotos) y al terminar pregunta si lo borra: ese perfil guarda tu sesión.
 * Deja fotos-subidas.json (lo ya subido, para no repetir) y capturas de
 * diagnóstico si algo falla.
 *
 * Requiere Node.js 18+, Google Chrome y Playwright (npm i playwright).
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

// ---------- lo que el script busca en la pantalla de Finangher ----------
// Si Finangher cambia una pantalla, se ajusta aquí, en un solo lugar.

const PANTALLA = {
  rutaCatalogo: "/mi-catalogo",
  rutaProducto: (id) => `/mi-catalogo/${id}`,
  rutaLogin: "/login",
  tituloCatalogo: "Mi catálogo",
  negocioActivo: '[data-testid="entity-badge-trigger"]',
  // El botón de la foto en la ficha del producto, siempre con el nombre exacto:
  // «Agregar foto de …» si aún no tiene foto, «Cambiar imagen de …» si ya tiene.
  botonesFoto: ["Agregar foto de ", "Cambiar imagen de "],
  selectorArchivo: 'input[type="file"]',
  // La foto del producto: <img alt="{nombre}">. Es la única prueba de éxito.
  foto: (nombre) => `img[alt="${nombre.replace(/["\\]/g, "\\$&")}"]`,
  // Los avisos solo sirven para fallar antes: nunca para dar algo por bueno.
  avisoError: /No se pudo (usar|conservar|guardar|actualizar) la imagen/i,
  operacionFallida: "Imagen · No se guardó",
  // Mientras se ve, la pantalla sigue guardando: no se recarga ni se sigue.
  guardando: /Guardando imagen/i,
  login: {
    conCorreo: /correo y contraseña/i,
    correo: /correo/i,
    clave: /contraseña/i,
    entrar: /iniciar sesión/i,
  },
};

const PANTALLA_CAMBIO = "La pantalla de Finangher cambió y este script ya no la reconoce: no se subió nada. Actualiza la skill organizar-catalogo.";

const BASE_URL_DEFECTO = "https://finangher.com";
const EXTENSIONES = [".jpg", ".jpeg", ".png", ".webp"];
const ESPERA_PRODUCTO_MS = 45_000;
const ESPERA_SUBIDA_MS = 120_000;
const ESPERA_FOTO_MS = 30_000;

// ---------- argumentos ----------

const args = process.argv.slice(2);
const opcion = (nombre) => {
  const arg = args.find((a) => a.startsWith(`--${nombre}=`));
  return arg === undefined ? undefined : arg.slice(nombre.length + 3);
};
const bandera = (nombre) => args.includes(`--${nombre}`);

function usar(mensaje) {
  console.error(`${mensaje}\n\nUso: node subir-fotos.mjs --fotos=<carpeta> --catalogo=<archivo> [--apply] [--limit=N] [--rehacer]`);
  process.exit(2);
}

const CONOCIDAS = ["fotos", "catalogo", "mapa", "negocio", "base-url", "cdp", "usuario", "clave", "limit", "apply", "rehacer"];
for (const a of args) {
  const nombre = a.replace(/^--/, "").split("=")[0];
  if (!a.startsWith("--") || !CONOCIDAS.includes(nombre)) usar(`Opción desconocida: ${a}`);
}

const FOTOS = opcion("fotos") ? path.resolve(opcion("fotos")) : "";
if (!FOTOS || !fs.existsSync(FOTOS) || !fs.statSync(FOTOS).isDirectory()) usar("--fotos debe ser una carpeta que existe.");
const MAPA = opcion("mapa") ? path.resolve(opcion("mapa")) : path.join(FOTOS, "mapa-fotos.csv");
if (!fs.existsSync(MAPA)) usar(`No encuentro el mapa: ${MAPA}`);
const CATALOGO = opcion("catalogo") ? path.resolve(opcion("catalogo")) : "";
if (!CATALOGO) usar("Falta --catalogo: el texto de Mi catálogo › Más acciones › Copiar catálogo, guardado en un archivo.");
if (!fs.existsSync(CATALOGO) || !fs.statSync(CATALOGO).isFile()) usar(`No encuentro el catálogo copiado: ${CATALOGO}`);

const APLICAR = bandera("apply");
const REHACER = bandera("rehacer");
const limiteTexto = opcion("limit");
if (limiteTexto !== undefined && !/^[1-9]\d*$/.test(limiteTexto)) usar("--limit debe ser un número entero positivo.");
const LIMITE = limiteTexto ? Number(limiteTexto) : Infinity;

let BASE;
try {
  BASE = new URL(opcion("base-url") || BASE_URL_DEFECTO);
} catch {
  usar("--base-url no es una dirección válida.");
}
const ES_LOCAL = ["localhost", "127.0.0.1", "[::1]"].includes(BASE.hostname) || BASE.hostname.endsWith(".localhost");
const USUARIO = opcion("usuario");
const CLAVE = opcion("clave");
if ((USUARIO || CLAVE) && !ES_LOCAL) {
  usar("--usuario y --clave solo se aceptan contra tu computadora (localhost). En finangher.com inicias sesión tú, a mano.");
}
if (Boolean(USUARIO) !== Boolean(CLAVE)) usar("--usuario y --clave van juntos.");
const CDP = opcion("cdp");
const NEGOCIO = opcion("negocio");

const PERFIL = path.join(FOTOS, "perfil-chrome");
const REGISTRO = path.join(FOTOS, "fotos-subidas.json");
const url = (ruta) => new URL(ruta, BASE).toString();

/** Error que se le muestra al dueño tal cual. */
class Detener extends Error {}

// ---------- utilidades ----------

/** Mismo nombre aunque cambien tildes, mayúsculas o espacios. */
export function normalizar(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** CSV con comas o punto y coma (Excel en español), comillas y BOM. */
export function leerCsv(texto) {
  const limpio = texto.replace(/^﻿/, "");
  const primera = limpio.split(/\r?\n/)[0] || "";
  const sep = (primera.match(/;/g) || []).length > (primera.match(/,/g) || []).length ? ";" : ",";
  const filas = [];
  let fila = [];
  let campo = "";
  let comillas = false;
  for (let i = 0; i < limpio.length; i += 1) {
    const c = limpio[i];
    if (comillas) {
      if (c === '"' && limpio[i + 1] === '"') { campo += '"'; i += 1; }
      else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === sep) { fila.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && limpio[i + 1] === "\n") i += 1;
      fila.push(campo); filas.push(fila); fila = []; campo = "";
    } else campo += c;
  }
  if (campo !== "" || fila.length > 0) { fila.push(campo); filas.push(fila); }
  return filas.filter((f) => f.some((v) => v.trim() !== ""));
}

function leerMapa() {
  const filas = leerCsv(fs.readFileSync(MAPA, "utf8"));
  if (filas.length === 0) usar(`El mapa está vacío: ${MAPA}`);
  const cabecera = filas[0].map(normalizar);
  const iProducto = cabecera.indexOf("producto");
  const iArchivo = cabecera.indexOf("archivo");
  if (iProducto < 0 || iArchivo < 0) usar(`El mapa necesita las columnas «producto» y «archivo». Tiene: ${filas[0].join(", ")}`);
  return filas.slice(1).map((f, i) => ({
    linea: i + 2,
    producto: (f[iProducto] || "").trim(),
    archivo: (f[iArchivo] || "").trim(),
  }));
}

/** Busca el archivo en la carpeta; si no trae extensión, prueba .jpg, .png y .webp. */
function buscarArchivo(nombre) {
  if (!nombre) return { error: "fila sin archivo" };
  const ruta = path.resolve(FOTOS, nombre);
  if (path.relative(FOTOS, ruta).startsWith("..")) return { error: "el archivo debe estar dentro de la carpeta de fotos" };
  const ext = path.extname(ruta).toLowerCase();
  if (ext) {
    if (!EXTENSIONES.includes(ext)) return { error: `formato ${ext}: Finangher acepta JPG, PNG o WebP` };
    return fs.existsSync(ruta) ? { ruta } : { error: `no existe ${nombre}` };
  }
  const hallada = EXTENSIONES.map((e) => ruta + e).find((r) => fs.existsSync(r));
  return hallada ? { ruta: hallada } : { error: `no existe ${nombre} (.jpg, .png o .webp)` };
}

const leerRegistro = () => (fs.existsSync(REGISTRO)
  ? JSON.parse(fs.readFileSync(REGISTRO, "utf8"))
  : { version: 1, items: {} });
const guardarRegistro = (r) => fs.writeFileSync(REGISTRO, `${JSON.stringify(r, null, 2)}\n`);

/** Pregunta en la terminal. Si no hay quien responda (entrada cerrada), devuelve "". */
function preguntar(mensaje) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    let respondida = false;
    rl.on("close", () => { if (!respondida) { console.log(""); resolve(""); } });
    rl.question(mensaje, (respuesta) => { respondida = true; rl.close(); resolve(respuesta); });
  });
}

const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
const slug = (t) => normalizar(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "producto";

// ---------- el catálogo copiado ----------

/**
 * Lee el texto de «Copiar catálogo»: un markdown con un bloque ```json``` que
 * trae productos[] con su id y su nombre. La página del producto es
 * /mi-catalogo/{id}. No usa ningún otro dato del bloque (costos, precios, stock).
 */
export function leerCatalogoCopiado(texto) {
  const bloques = [...String(texto).matchAll(/```json[^\n]*\r?\n([\s\S]*?)\r?\n\s*```/g)].map((m) => m[1]);
  for (const bloque of bloques) {
    let datos;
    try { datos = JSON.parse(bloque); } catch { continue; }
    if (!Array.isArray(datos?.productos)) continue;
    const productos = datos.productos
      .filter((p) => typeof p?.recursoClasificadoId === "string" && typeof p?.nombre === "string")
      .map((p) => ({ nombre: p.nombre, id: p.recursoClasificadoId }));
    return { productos, generado: typeof datos.generado === "string" ? datos.generado : null };
  }
  return null;
}

function cargarCatalogo() {
  const leido = leerCatalogoCopiado(fs.readFileSync(CATALOGO, "utf8"));
  if (!leido) {
    usar(`No encontré la lista de productos en ${CATALOGO}.\n` +
      "Copia de nuevo con Mi catálogo › Más acciones › Copiar catálogo y pega el texto completo, sin cambiarlo.");
  }
  if (leido.productos.length === 0) usar(`El catálogo copiado no trae productos: ${CATALOGO}`);
  return leido;
}

// ---------- navegador ----------

async function abrirNavegador() {
  let chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch {
    console.error("Falta Playwright. En la carpeta de la skill: npm i playwright");
    process.exit(2);
  }
  if (CDP) {
    const navegador = await chromium.connectOverCDP(CDP);
    const contexto = navegador.contexts()[0];
    if (!contexto) throw new Detener("El Chrome conectado no tiene ninguna ventana abierta.");
    const pagina = await contexto.newPage();
    pagina.setDefaultNavigationTimeout(90_000);
    return { pagina, cerrar: async () => { await pagina.close().catch(() => {}); await navegador.close().catch(() => {}); } };
  }
  // Google Chrome real con un perfil propio: así se subieron decenas de fotos de catálogos reales.
  const contexto = await chromium.launchPersistentContext(PERFIL, { channel: "chrome", headless: false })
    .catch((error) => {
      if (/chrome|executable/i.test(error.message)) throw new Detener("No encontré Google Chrome. Instálalo y vuelve a correr.");
      throw error;
    });
  const pagina = contexto.pages()[0] || await contexto.newPage();
  pagina.setDefaultNavigationTimeout(90_000); // conexiones lentas
  return { pagina, cerrar: () => contexto.close().catch(() => {}) };
}

/** Solo localhost: el formulario «Con correo y contraseña», como lo llenaría una persona. */
async function iniciarSesionLocal(pagina) {
  await pagina.goto(url(PANTALLA.rutaLogin), { waitUntil: "domcontentloaded" });
  const conCorreo = pagina.getByRole("button", { name: PANTALLA.login.conCorreo });
  if (!(await conCorreo.waitFor({ state: "visible", timeout: 60_000 }).then(() => true).catch(() => false))) return; // ya había sesión
  await conCorreo.click();
  await pagina.getByLabel(PANTALLA.login.correo).fill(USUARIO);
  await pagina.getByLabel(PANTALLA.login.clave).fill(CLAVE);
  await pagina.getByRole("button", { name: PANTALLA.login.entrar }).click();
  await pagina.getByLabel(PANTALLA.login.clave).waitFor({ state: "detached", timeout: 30_000 }).catch(() => {});
  await pausa(3000);
}

/** Entra a «Mi catálogo» como el dueño: confirma la sesión. */
async function entrarAlCatalogo(pagina) {
  await pagina.goto(url(PANTALLA.rutaCatalogo), { waitUntil: "domcontentloaded" });
  const titulo = pagina.getByRole("heading", { name: PANTALLA.tituloCatalogo, exact: true });
  if (!(await titulo.waitFor({ state: "visible", timeout: 90_000 }).then(() => true).catch(() => false))) {
    throw new Detener(`No se abrió «${PANTALLA.tituloCatalogo}». ¿Iniciaste sesión y elegiste tu negocio? ` +
      "Si ya lo hiciste y la pantalla se ve distinta: " + PANTALLA_CAMBIO);
  }
}

async function negocioActivo(pagina) {
  const insignia = pagina.locator(PANTALLA.negocioActivo).first();
  if (!(await insignia.waitFor({ state: "visible", timeout: 15_000 }).then(() => true).catch(() => false))) return null;
  return (await insignia.innerText()).replace(/\s+/g, " ").trim();
}

// ---------- plan ----------

function armarPlan(mapa, catalogo, registro) {
  const porNombre = new Map();
  for (const p of catalogo) {
    const clave = normalizar(p.nombre);
    porNombre.set(clave, [...(porNombre.get(clave) || []), p]);
  }
  const vecesEnMapa = new Map();
  for (const fila of mapa) {
    const clave = normalizar(fila.producto);
    vecesEnMapa.set(clave, (vecesEnMapa.get(clave) || 0) + 1);
  }
  return mapa.map((fila) => {
    const clave = normalizar(fila.producto);
    const base = { ...fila };
    if (!fila.producto) return { ...base, estado: "no se sube", motivo: "fila sin producto" };
    if (vecesEnMapa.get(clave) > 1) return { ...base, estado: "no se sube", motivo: "el producto está más de una vez en el mapa" };
    const archivo = buscarArchivo(fila.archivo);
    if (archivo.error) return { ...base, estado: "no se sube", motivo: archivo.error };
    const hallados = porNombre.get(clave) || [];
    if (hallados.length === 0) return { ...base, estado: "no se sube", motivo: "no está en el catálogo copiado con ese nombre" };
    if (hallados.length > 1) return { ...base, estado: "no se sube", motivo: `hay ${hallados.length} productos con ese nombre en el catálogo` };
    const [producto] = hallados;
    if (!/^[A-Za-z0-9_-]+$/.test(producto.id)) return { ...base, estado: "no se sube", motivo: "el catálogo copiado trae un enlace raro para este producto" };
    const enlace = PANTALLA.rutaProducto(producto.id);
    const id = url(enlace);
    const comun = { ...base, nombreWeb: producto.nombre, enlace, id, ruta: archivo.ruta };
    const previo = registro.items[id];
    if (previo?.ok && !REHACER) return { ...comun, estado: "ya subida", motivo: `el ${previo.en.slice(0, 10)}` };
    return { ...comun, estado: "lista", motivo: "" };
  });
}

// ---------- un producto ----------

const botonFoto = (pagina, prefijo, nombre) => pagina.getByRole("button", { name: prefijo + nombre, exact: true });
const escaparRegex = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Abre el producto y exige la pantalla esperada: el botón de la foto («Agregar
 * foto de …» o «Cambiar imagen de …») con el nombre exacto y un único selector
 * de archivo. Devuelve el botón y la foto que muestra ahora, o el motivo por el
 * que no se reconoce la pantalla.
 */
async function abrirProducto(pagina, item) {
  await pagina.goto(url(item.enlace), { waitUntil: "domcontentloaded" });
  const [primero, ...resto] = PANTALLA.botonesFoto.map((p) => botonFoto(pagina, p, item.nombreWeb));
  const cualquiera = resto.reduce((acc, b) => acc.or(b), primero);
  const visible = await cualquiera.first().waitFor({ state: "visible", timeout: ESPERA_PRODUCTO_MS }).then(() => true).catch(() => false);
  if (!visible) {
    // Un botón de foto con otro nombre: es otro producto u otro negocio.
    const otro = pagina.getByRole("button", { name: new RegExp(`^(${PANTALLA.botonesFoto.map(escaparRegex).join("|")})`) });
    if (await otro.count()) {
      return { motivo: `«${item.nombreWeb}» no abrió: la pantalla muestra otro producto. ¿Está activo el negocio correcto y el catálogo copiado es de ese negocio?` };
    }
    return { motivo: `«${item.nombreWeb}» no muestra el botón para su foto. ¿Está activo el negocio correcto? Si lo está: ${PANTALLA_CAMBIO}` };
  }
  const entradas = await pagina.locator(PANTALLA.selectorArchivo).count();
  if (entradas !== 1) return { motivo: `«${item.nombreWeb}»: se esperaba 1 selector de archivo y hay ${entradas}. ${PANTALLA_CAMBIO}` };
  const boton = cualquiera.first();
  const srcAntes = await fotoDe(boton, item.nombreWeb).getAttribute("src", { timeout: 1000 }).catch(() => null);
  return { boton, srcAntes };
}

/** La foto vive junto a su botón: <img alt="{nombre}">. */
const fotoDe = (boton, nombre) => boton.locator("xpath=..").locator(PANTALLA.foto(nombre)).first();

/** Un aviso de error en la ficha corta la espera; nunca se usa un aviso para dar algo por bueno. */
async function avisoDeError(pagina, item) {
  const error = pagina.getByRole("alert").filter({ hasText: PANTALLA.avisoError }).first();
  if (await error.isVisible().catch(() => false)) return (await error.innerText().catch(() => "")).trim() || "la pantalla avisó que no pudo guardar la imagen";
  const fila = pagina.getByText(PANTALLA.operacionFallida, { exact: true }).first();
  if (await fila.isVisible().catch(() => false)) return `la pantalla dice «${PANTALLA.operacionFallida}» para «${item.nombreWeb}»`;
  return null;
}

/**
 * Adjunta el archivo y espera a que la propia pantalla termine de guardar
 * («Guardando imagen…» desaparece). No da nada por bueno: eso lo decide
 * fotoSeVe() al recargar. Recargar antes cortaría la subida.
 */
async function subirFoto(pagina, item) {
  await pagina.locator(PANTALLA.selectorArchivo).setInputFiles(item.ruta); // adjuntar, sin abrir la ventana de archivos
  const guardando = pagina.getByText(PANTALLA.guardando).first();
  const hasta = Date.now() + ESPERA_SUBIDA_MS;
  let quieto = 0;
  await pausa(1000);
  while (Date.now() < hasta) {
    const error = await avisoDeError(pagina, item);
    if (error) return { error };
    quieto = (await guardando.isVisible().catch(() => false)) ? 0 : quieto + 1;
    if (quieto >= 8) return {}; // 2 segundos sin «Guardando imagen…»
    await pausa(250);
  }
  return { error: "la pantalla siguió guardando más de 2 minutos" };
}

/**
 * La única prueba de éxito: se recarga el producto, el botón pasa a «Cambiar
 * imagen de {nombre}» y su foto carga (ancho mayor que cero) y es otra que antes.
 */
async function fotoSeVe(pagina, item, srcAntes) {
  const hasta = Date.now() + ESPERA_FOTO_MS;
  while (Date.now() < hasta) {
    await pagina.goto(url(item.enlace), { waitUntil: "domcontentloaded" });
    const boton = botonFoto(pagina, PANTALLA.botonesFoto.at(-1), item.nombreWeb);
    if (await boton.waitFor({ state: "visible", timeout: ESPERA_PRODUCTO_MS }).then(() => true).catch(() => false)) {
      const foto = fotoDe(boton, item.nombreWeb);
      for (let i = 0; i < 10; i += 1) {
        const estado = await foto.evaluate((img) => ({ carga: img.complete && img.naturalWidth > 0, src: img.getAttribute("src") })).catch(() => null);
        if (estado?.carga && estado.src !== srcAntes) return true;
        await pausa(1000);
      }
    }
  }
  return false;
}

async function diagnostico(pagina, item, motivo) {
  const captura = path.join(FOTOS, `diagnostico-${slug(item.producto)}.png`);
  await pagina.screenshot({ path: captura, fullPage: true }).catch(() => {});
  return new Detener(`${motivo}\nCaptura: ${captura}`);
}

// ---------- informe ----------

function imprimirPlan(plan) {
  const ancho = Math.min(40, Math.max(10, ...plan.map((p) => p.producto.length)));
  for (const p of plan) {
    const estado = p.estado === "lista" ? (APLICAR ? "por subir" : "se subiría") : p.estado;
    console.log(`  ${p.producto.padEnd(ancho)}  ${estado}${p.motivo ? ` (${p.motivo})` : ""}`);
  }
}

function imprimirSinEmparejar(catalogo, mapa) {
  const enMapa = new Set(mapa.map((f) => normalizar(f.producto)));
  const sueltos = catalogo.filter((p) => !enMapa.has(normalizar(p.nombre))).map((p) => p.nombre).sort((a, b) => a.localeCompare(b, "es"));
  if (sueltos.length === 0) return;
  const MAX = 60;
  console.log(`\nProductos del catálogo que no están en el mapa (${sueltos.length}); sirven para corregir nombres del mapa:`);
  for (const nombre of sueltos.slice(0, MAX)) console.log(`  ${nombre}`);
  if (sueltos.length > MAX) console.log(`  … y ${sueltos.length - MAX} más`);
}

async function ofrecerBorrarPerfil() {
  if (CDP || !fs.existsSync(PERFIL)) return;
  const respuesta = await preguntar("\n¿Borro el perfil de Chrome que guarda tu sesión? (s/n) ");
  if (normalizar(respuesta) === "s") {
    fs.rmSync(PERFIL, { recursive: true, force: true });
    console.log("Perfil borrado. La próxima vez inicias sesión de nuevo.");
  } else {
    console.log(`Se queda en ${PERFIL}. Bórralo cuando termines: guarda tu sesión de Finangher.`);
  }
}

// ---------- principal ----------

async function main() {
  const mapa = leerMapa();
  const { productos: catalogo, generado } = cargarCatalogo();
  const registro = leerRegistro();
  let salida = 0;
  let navegador;
  let hechas = 0;
  try {
    navegador = await abrirNavegador();
    const { pagina } = navegador;
    if (USUARIO) {
      await iniciarSesionLocal(pagina);
    } else {
      await pagina.goto(url(PANTALLA.rutaCatalogo), { waitUntil: "domcontentloaded" });
      await preguntar(
        `\n${APLICAR ? "MODO SUBIR" : "SIMULACIÓN (no sube nada)"} · ${BASE.origin} · ${mapa.length} filas en el mapa\n` +
        "En la ventana de Chrome: inicia sesión y deja activo tu negocio.\n" +
        "Cuando veas tu catálogo, vuelve aquí y presiona Enter. ");
    }

    await entrarAlCatalogo(pagina);
    const negocio = await negocioActivo(pagina);
    console.log(`\nNegocio activo: ${negocio ?? "(no se pudo leer)"} · ${catalogo.length} productos en el catálogo copiado` +
      (generado ? ` (copiado el ${generado.slice(0, 10)})` : ""));
    if (NEGOCIO && (!negocio || !normalizar(negocio).includes(normalizar(NEGOCIO)))) {
      throw new Detener(`El negocio activo no es «${NEGOCIO}». Cámbialo en Finangher y vuelve a correr.`);
    }

    const plan = armarPlan(mapa, catalogo, registro);
    console.log(`\nPlan (${APLICAR ? "subir" : "simulación"}):`);
    imprimirPlan(plan);
    imprimirSinEmparejar(catalogo, mapa);

    const listas = plan.filter((p) => p.estado === "lista");
    const cuenta = {};
    const sumar = (k) => { cuenta[k] = (cuenta[k] || 0) + 1; };
    for (const p of plan.filter((x) => x.estado !== "lista")) sumar(p.estado);

    console.log(APLICAR ? "\nSubiendo:" : "\nComprobando que cada producto abre (no se sube nada):");
    for (const item of listas) {
      if (APLICAR && hechas >= LIMITE) { sumar("pendiente (límite)"); continue; }
      const { boton, srcAntes, motivo } = await abrirProducto(pagina, item);
      if (!boton) throw await diagnostico(pagina, item, motivo);
      if (!APLICAR) {
        sumar("se subiría");
        console.log(`  ${item.producto}: abre bien`);
        continue;
      }
      const { error } = await subirFoto(pagina, item);
      if (error) throw await diagnostico(pagina, item, `«${item.nombreWeb}»: ${error}. Se detiene sin seguir.`);
      if (!(await fotoSeVe(pagina, item, srcAntes))) {
        throw await diagnostico(pagina, item, `«${item.nombreWeb}»: se guardó, pero la foto no se ve. Revisa el producto y corre de nuevo con --rehacer.`);
      }
      registro.items[item.id] = { ok: true, producto: item.nombreWeb, archivo: path.basename(item.ruta), en: new Date().toISOString() };
      guardarRegistro(registro);
      hechas += 1;
      sumar("subida");
      console.log(`  ${item.producto}: subida y se ve`);
      await pausa(1500);
    }

    console.log("\nResumen:", Object.entries(cuenta).map(([k, v]) => `${v} ${k}`).join(" · ") || "nada que hacer");
    if (!APLICAR && listas.length > 0) console.log("Siguiente paso, el piloto: el mismo comando con --apply --limit=3");
    if (APLICAR && cuenta["pendiente (límite)"]) console.log("Revisa esas fotos en Mi catálogo; si están bien, corre con --apply para el resto.");
  } catch (error) {
    const mensaje = hechas > 0 ? error.message.replace("no se subió nada", "no se subió esta foto") : error.message;
    console.error(`\nSE DETUVO: ${mensaje}`);
    if (hechas > 0) console.error(`Las ${hechas} fotos anteriores sí quedaron subidas y anotadas en fotos-subidas.json.`);
    if (!(error instanceof Detener) && navegador) {
      const captura = path.join(FOTOS, "diagnostico-detenido.png");
      if (await navegador.pagina.screenshot({ path: captura, fullPage: true }).then(() => true).catch(() => false)) console.error(`Captura: ${captura}`);
    }
    salida = 1;
  } finally {
    if (navegador) await navegador.cerrar();
    await ofrecerBorrarPerfil();
  }
  process.exit(salida);
}

main();
