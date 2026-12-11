#!/usr/bin/env node
/**
 * Sube las fotos de tus productos a Finangher por la web, como lo haría una
 * persona: abre cada producto en «Mi catálogo», adjunta su foto en «Cambiar
 * imagen» y comprueba que la foto se vea. No usa claves de acceso ni llamadas
 * directas: solo clics, adjuntar archivos y leer lo que la pantalla muestra.
 *
 * Entrada: una carpeta con las fotos originales (JPG, PNG o WebP) y el archivo
 * mapa-fotos.csv, con las columnas «producto» y «archivo», que el dueño revisó.
 *
 * Uso:
 *   node subir-fotos.mjs --fotos=<carpeta>                     simulación: lista qué subiría y qué no
 *   node subir-fotos.mjs --fotos=<carpeta> --apply --limit=3   piloto de 3: el dueño las mira
 *   node subir-fotos.mjs --fotos=<carpeta> --apply             el resto
 *   node subir-fotos.mjs --fotos=<carpeta> --apply --rehacer   vuelve a subir las ya subidas
 *
 * Opciones:
 *   --mapa=<archivo.csv>   por defecto <carpeta>/mapa-fotos.csv
 *   --negocio="Nombre"     se detiene si el negocio activo no muestra ese nombre
 *   --base-url=<url>       por defecto https://finangher.com
 *   --navegador=chromium   usa el Chromium de Playwright si no tienes Chrome
 *   --cdp=<url>            se conecta a un Chrome que abriste tú (ver la referencia)
 *   --usuario=… --clave=…  solo para pruebas en tu computadora (localhost);
 *                          en finangher.com el inicio de sesión lo haces tú, a mano.
 *
 * Deja en la carpeta: perfil-chrome/ (guarda tu sesión: bórralo al terminar),
 * fotos-subidas.json (lo ya subido, para no repetir) y capturas de diagnóstico
 * si algo falla.
 *
 * Requiere Node.js 18+ y Playwright (npm i playwright).
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";

const BASE_URL_DEFECTO = "https://finangher.com";
const EXTENSIONES = [".jpg", ".jpeg", ".png", ".webp"];
const ESPERA_PRODUCTO_MS = 45_000;
const ESPERA_SUBIDA_MS = 120_000;
const ESPERA_FOTO_MS = 30_000;
const PREFIJO_ENLACE = "Ver detalle de ";
const AVISO_ERROR = /No se pudo (usar|conservar|guardar|actualizar) la imagen/i;

// ---------- argumentos ----------

const args = process.argv.slice(2);
const opcion = (nombre) => {
  const arg = args.find((a) => a.startsWith(`--${nombre}=`));
  return arg === undefined ? undefined : arg.slice(nombre.length + 3);
};
const bandera = (nombre) => args.includes(`--${nombre}`);

function usar(mensaje) {
  console.error(`${mensaje}\n\nUso: node subir-fotos.mjs --fotos=<carpeta> [--apply] [--limit=N] [--rehacer]`);
  process.exit(2);
}

const CONOCIDAS = ["fotos", "mapa", "negocio", "base-url", "navegador", "cdp", "usuario", "clave", "limit", "apply", "rehacer"];
for (const a of args) {
  const nombre = a.replace(/^--/, "").split("=")[0];
  if (!a.startsWith("--") || !CONOCIDAS.includes(nombre)) usar(`Opción desconocida: ${a}`);
}

const FOTOS = opcion("fotos") ? path.resolve(opcion("fotos")) : "";
if (!FOTOS || !fs.existsSync(FOTOS) || !fs.statSync(FOTOS).isDirectory()) usar("--fotos debe ser una carpeta que existe.");
const MAPA = opcion("mapa") ? path.resolve(opcion("mapa")) : path.join(FOTOS, "mapa-fotos.csv");
if (!fs.existsSync(MAPA)) usar(`No encuentro el mapa: ${MAPA}`);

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
const NAVEGADOR = opcion("navegador") || "chrome";
if (!["chrome", "chromium"].includes(NAVEGADOR)) usar("--navegador acepta chrome o chromium.");
const NEGOCIO = opcion("negocio");

const PERFIL = path.join(FOTOS, "perfil-chrome");
const REGISTRO = path.join(FOTOS, "fotos-subidas.json");
const url = (ruta) => new URL(ruta, BASE).toString();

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

function esperarEnter(mensaje) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => rl.question(mensaje, () => { rl.close(); resolve(); }));
}

const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
const slug = (t) => normalizar(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "producto";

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
    if (!contexto) throw new Error("El Chrome conectado no tiene ninguna ventana abierta.");
    const pagina = await contexto.newPage();
    pagina.setDefaultNavigationTimeout(90_000);
    return { contexto, pagina, cerrar: async () => { await pagina.close().catch(() => {}); await navegador.close().catch(() => {}); } };
  }
  const contexto = await chromium.launchPersistentContext(PERFIL, {
    ...(NAVEGADOR === "chrome" ? { channel: "chrome" } : {}),
    headless: false,
    viewport: { width: 1366, height: 900 },
    args: ["--disable-blink-features=AutomationControlled"],
    ignoreDefaultArgs: ["--enable-automation"],
  }).catch((error) => {
    if (NAVEGADOR === "chrome" && /chrome|executable/i.test(error.message)) {
      throw new Error("No encontré Google Chrome. Instálalo, o corre «npx playwright install chromium» y usa --navegador=chromium.");
    }
    throw error;
  });
  const pagina = contexto.pages()[0] || await contexto.newPage();
  pagina.setDefaultNavigationTimeout(90_000); // conexiones lentas
  return { contexto, pagina, cerrar: () => contexto.close().catch(() => {}) };
}

/** Solo localhost: el formulario «Con correo y contraseña», como lo llenaría una persona. */
async function iniciarSesionLocal(pagina) {
  await pagina.goto(url("/login"), { waitUntil: "domcontentloaded" });
  const conCorreo = pagina.getByRole("button", { name: /correo y contraseña/i });
  if (!(await conCorreo.waitFor({ state: "visible", timeout: 60_000 }).then(() => true).catch(() => false))) return; // ya había sesión
  await conCorreo.click();
  await pagina.getByLabel(/correo/i).fill(USUARIO);
  await pagina.getByLabel(/contraseña/i).fill(CLAVE);
  await pagina.getByRole("button", { name: /iniciar sesión/i }).click();
  await pagina.getByLabel(/contraseña/i).waitFor({ state: "detached", timeout: 30_000 }).catch(() => {});
  await pausa(3000);
}

async function negocioActivo(pagina) {
  const insignia = pagina.getByTestId("entity-badge-trigger").first();
  if (!(await insignia.waitFor({ state: "visible", timeout: 15_000 }).then(() => true).catch(() => false))) return null;
  return (await insignia.innerText()).replace(/\s+/g, " ").trim();
}

// ---------- leer «Mi catálogo» ----------

const enlacesProducto = (pagina) => pagina.locator(`a[aria-label^="${PREFIJO_ENLACE}"]`);

async function esperarLista(pagina) {
  const hasta = Date.now() + 60_000;
  let anterior = -1;
  let estable = 0;
  while (Date.now() < hasta) {
    const cargando = await pagina.getByLabel("Cargando catálogo").isVisible().catch(() => false);
    const vacia = await pagina.getByText(/No tienes productos en tu catálogo todavía|No se encontraron resultados/).isVisible().catch(() => false);
    const n = await enlacesProducto(pagina).count();
    if (!cargando && (n > 0 || vacia)) {
      estable = n === anterior ? estable + 1 : 0;
      if (estable >= 4) return n;
    }
    anterior = n;
    await pausa(500);
  }
  throw new Error("«Mi catálogo» no terminó de cargar en 60 segundos.");
}

async function leerPestana(pagina) {
  const n = await esperarLista(pagina);
  if (n === 0) return [];
  return enlacesProducto(pagina).evaluateAll((enlaces, prefijo) => enlaces.map((a) => ({
    nombre: (a.getAttribute("aria-label") || "").slice(prefijo.length),
    enlace: new URL(a.getAttribute("href"), location.href).pathname,
  })), PREFIJO_ENLACE);
}

/** Lee la lista nombre → enlace de «Lo que vendo» y «Lo que compro», como la ve el dueño. */
async function leerCatalogo(pagina) {
  await pagina.goto(url("/mi-catalogo"), { waitUntil: "domcontentloaded" });
  const titulo = pagina.getByRole("heading", { name: "Mi catálogo", exact: true });
  if (!(await titulo.waitFor({ state: "visible", timeout: 90_000 }).then(() => true).catch(() => false))) {
    throw new Error("No se abrió «Mi catálogo». ¿Iniciaste sesión y elegiste tu negocio?");
  }
  const productos = new Map();
  for (const pestana of ["Lo que vendo", "Lo que compro"]) {
    const boton = pagina.getByRole("button", { name: pestana, exact: true });
    if (await boton.isVisible().catch(() => false)) await boton.click();
    for (const p of await leerPestana(pagina)) productos.set(p.enlace, p);
  }
  if (productos.size === 0) {
    const filas = await pagina.locator("[data-row-id], [data-index]").count();
    if (filas > 0) throw new Error("La lista se ve en modo celular. Agranda la ventana de Chrome y vuelve a correr.");
  }
  return [...productos.values()];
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
    if (hallados.length === 0) return { ...base, estado: "no se sube", motivo: "no está en Mi catálogo con ese nombre" };
    if (hallados.length > 1) return { ...base, estado: "no se sube", motivo: `hay ${hallados.length} productos con ese nombre en Mi catálogo` };
    const [producto] = hallados;
    const id = url(producto.enlace);
    const previo = registro.items[id];
    if (previo?.ok && !REHACER) return { ...base, nombreWeb: producto.nombre, enlace: producto.enlace, id, ruta: archivo.ruta, estado: "ya subida", motivo: `el ${previo.en.slice(0, 10)}` };
    return { ...base, nombreWeb: producto.nombre, enlace: producto.enlace, id, ruta: archivo.ruta, estado: "lista", motivo: "" };
  });
}

// ---------- un producto ----------

/** Abre el producto y exige el botón «Cambiar imagen de {nombre}» exacto: si no aparece, no es la pantalla correcta. */
async function abrirProducto(pagina, item) {
  await pagina.goto(url(item.enlace), { waitUntil: "domcontentloaded" });
  const boton = pagina.getByRole("button", { name: `Cambiar imagen de ${item.nombreWeb}`, exact: true });
  try {
    await boton.waitFor({ state: "visible", timeout: ESPERA_PRODUCTO_MS });
  } catch {
    return null;
  }
  return boton;
}

const fotoDe = (boton, nombre) => boton.locator("xpath=..").getByAltText(nombre, { exact: true }).first();

async function subirFoto(pagina, boton, item) {
  const entradas = pagina.locator('input[type="file"]');
  const cuantas = await entradas.count();
  if (cuantas !== 1) return { resultado: "error", detalle: `se esperaba 1 selector de archivo y hay ${cuantas}` };
  const foto = fotoDe(boton, item.nombreWeb);
  const anterior = await foto.getAttribute("src", { timeout: 1000 }).catch(() => null);
  const error = pagina.getByText(AVISO_ERROR).first();
  const exito = pagina.getByText("Imagen actualizada", { exact: true });
  const operaciones = pagina.getByRole("button", { name: "Ver operaciones de catálogo", exact: true });

  await entradas.setInputFiles(item.ruta); // adjuntar, sin abrir la ventana de archivos

  const hasta = Date.now() + ESPERA_SUBIDA_MS;
  while (Date.now() < hasta) {
    if (await error.isVisible().catch(() => false)) {
      return { resultado: "error", detalle: (await error.innerText().catch(() => "")) || "la app avisó que no pudo guardar la imagen" };
    }
    const actual = await foto.getAttribute("src", { timeout: 500 }).catch(() => null);
    // Una foto nueva en pantalla separa esta subida de avisos anteriores; el
    // guardado lo confirma la cola de operaciones («Imagen · Guardado»).
    if (actual && actual !== anterior) {
      if (await operaciones.isVisible().catch(() => false)) {
        if ((await operaciones.getAttribute("aria-expanded")) !== "true") await operaciones.click();
        const panel = pagina.getByRole("dialog").filter({ has: pagina.getByText(item.nombreWeb, { exact: true }) }).first();
        const fila = panel.getByText(item.nombreWeb, { exact: true }).first().locator("..");
        if (await fila.getByText("Imagen · No se guardó", { exact: true }).isVisible().catch(() => false)) {
          return { resultado: "error", detalle: "la cola de operaciones dice «Imagen · No se guardó»" };
        }
        if (await fila.getByText("Imagen · Guardado", { exact: true }).isVisible().catch(() => false)) return { resultado: "ok" };
      } else if (await exito.isVisible().catch(() => false)) {
        return { resultado: "ok" };
      }
    }
    await pausa(250);
  }
  return { resultado: "tiempo", detalle: "no confirmó el guardado en 2 minutos" };
}

/** La subida puede salir bien y la foto no verse: se recarga el producto y se exige la foto cargada. */
async function fotoSeVe(pagina, item) {
  const boton = await abrirProducto(pagina, item);
  if (!boton) return false;
  const foto = fotoDe(boton, item.nombreWeb);
  const hasta = Date.now() + ESPERA_FOTO_MS;
  while (Date.now() < hasta) {
    const carga = await foto.evaluate((img) => img.complete && img.naturalWidth > 0).catch(() => false);
    if (carga) return true;
    await pausa(1000);
  }
  return false;
}

async function diagnostico(pagina, item, motivo) {
  const captura = path.join(FOTOS, `diagnostico-${slug(item.producto)}.png`);
  await pagina.screenshot({ path: captura, fullPage: true }).catch(() => {});
  return `${motivo}. Captura: ${captura}`;
}

// ---------- principal ----------

function imprimirPlan(plan) {
  const ancho = Math.min(40, Math.max(10, ...plan.map((p) => p.producto.length)));
  for (const p of plan) {
    const estado = p.estado === "lista" ? (APLICAR ? "por subir" : "se subiría") : p.estado;
    console.log(`  ${p.producto.padEnd(ancho)}  ${estado}${p.motivo ? ` (${p.motivo})` : ""}`);
  }
}

async function main() {
  const mapa = leerMapa();
  const registro = leerRegistro();
  const { pagina, cerrar } = await abrirNavegador();
  let salida = 0;
  try {
    if (USUARIO) {
      await iniciarSesionLocal(pagina);
    } else {
      await pagina.goto(url("/mi-catalogo"), { waitUntil: "domcontentloaded" });
      await esperarEnter(
        `\n${APLICAR ? "MODO SUBIR" : "SIMULACIÓN (no sube nada)"} · ${BASE.origin} · ${mapa.length} filas en el mapa\n` +
        "En la ventana de Chrome: inicia sesión y deja activo tu negocio.\n" +
        "Cuando veas tu catálogo, vuelve aquí y presiona Enter. ");
    }

    const catalogo = await leerCatalogo(pagina);
    const negocio = await negocioActivo(pagina);
    console.log(`\nNegocio activo: ${negocio ?? "(no se pudo leer)"} · ${catalogo.length} productos en Mi catálogo`);
    // Los nombres tal como los muestra Finangher: sirven para corregir el mapa.
    const comillas = (t) => `"${String(t).replace(/"/g, '""')}"`;
    fs.writeFileSync(path.join(FOTOS, "catalogo-leido.csv"),
      `producto\n${catalogo.map((p) => comillas(p.nombre)).sort().join("\n")}\n`);
    if (NEGOCIO && (!negocio || !normalizar(negocio).includes(normalizar(NEGOCIO)))) {
      throw new Error(`El negocio activo no es «${NEGOCIO}». Cámbialo en Finangher y vuelve a correr.`);
    }

    const plan = armarPlan(mapa, catalogo, registro);
    console.log(`\nPlan (${APLICAR ? "subir" : "simulación"}):`);
    imprimirPlan(plan);

    const listas = plan.filter((p) => p.estado === "lista");
    const cuenta = {};
    const sumar = (k) => { cuenta[k] = (cuenta[k] || 0) + 1; };
    for (const p of plan.filter((x) => x.estado !== "lista")) sumar(p.estado);

    console.log(APLICAR ? "\nSubiendo:" : "\nComprobando que cada producto abre (no se sube nada):");
    let hechas = 0;
    for (const item of listas) {
      if (APLICAR && hechas >= LIMITE) { sumar("pendiente (límite)"); continue; }
      const boton = await abrirProducto(pagina, item);
      if (!boton) {
        throw new Error(await diagnostico(pagina, item, `«${item.nombreWeb}» no abrió con su botón «Cambiar imagen». ¿Está activo el negocio correcto?`));
      }
      if (!APLICAR) {
        sumar("se subiría");
        console.log(`  ${item.producto}: abre bien`);
        continue;
      }
      const { resultado, detalle } = await subirFoto(pagina, boton, item);
      if (resultado !== "ok") throw new Error(await diagnostico(pagina, item, `«${item.nombreWeb}»: ${detalle}. Se detiene sin seguir`));
      if (!(await fotoSeVe(pagina, item))) {
        throw new Error(await diagnostico(pagina, item, `«${item.nombreWeb}»: se guardó, pero la foto no se ve. Revisa el producto y corre de nuevo con --rehacer`));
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
    console.error(`\nSE DETUVO: ${error.message}`);
    if (!/Captura:/.test(error.message)) {
      const captura = path.join(FOTOS, "diagnostico-detenido.png");
      if (await pagina.screenshot({ path: captura, fullPage: true }).then(() => true).catch(() => false)) console.error(`Captura: ${captura}`);
    }
    salida = 1;
  } finally {
    await cerrar();
    if (!CDP) console.log(`\nAl terminar, borra ${PERFIL}: guarda tu sesión de Finangher.`);
  }
  process.exit(salida);
}

main();
