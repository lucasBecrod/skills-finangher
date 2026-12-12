#!/usr/bin/env node
/**
 * Consulta el rastreo público de Shalom (https://shalom.com.pe/rastrea) con un
 * navegador real y devuelve el estado del envío en JSON.
 *
 * Uso:  node rastrear-shalom.js <numero-de-orden> <codigo> [--con-destinatario] [--con-ventana]
 *
 * Solo lectura. No inicia sesión ni usa credenciales: bastan el número de orden
 * y el código de 4 caracteres impresos en el ticket.
 *
 * Códigos de salida: 0 encontrado · 2 uso incorrecto · 3 orden no encontrada ·
 * 4 la página cambió o no respondió.
 */
const { chromium } = require('playwright');

const ETAPAS = ['En origen', 'En tránsito', 'En destino', 'Entregado'];
const URL_RASTREO = 'https://shalom.com.pe/rastrea';

let navegador = null;

async function salir(codigo, datos) {
  if (navegador) await navegador.close().catch(() => {});
  process.stdout.write(`${JSON.stringify(datos, null, 2)}\n`);
  process.exit(codigo);
}

(async () => {
  const args = process.argv.slice(2);
  const banderas = new Set(args.filter((a) => a.startsWith('--')));
  const [orden, codigo] = args.filter((a) => !a.startsWith('--'));

  if (!/^\d{8,12}$/.test(orden || '') || !/^[A-Za-z0-9]{4}$/.test(codigo || '')) {
    await salir(2, {
      ok: false,
      error: 'uso',
      mensaje: 'Uso: rastrear-shalom.js <orden de 8 a 12 dígitos> <código de 4 caracteres>',
    });
  }

  const base = { transportista: 'shalom', orden, consultado_en: new Date().toISOString() };

  try {
    navegador = await chromium.launch({ headless: !banderas.has('--con-ventana') });
    const pagina = await navegador.newPage();
    await pagina.goto(URL_RASTREO, { waitUntil: 'networkidle', timeout: 45000 });
    await pagina.getByRole('textbox', { name: 'N° de Orden' }).fill(orden);
    await pagina.getByRole('textbox', { name: 'Código de Orden' }).fill(codigo.toUpperCase());
    await pagina.getByRole('button', { name: 'Buscar' }).click();

    const encontrada = pagina.getByText(/N° DE ORDEN:/).first();
    const noEncontrada = pagina.getByText(/No se encontró la orden/i).first();
    await Promise.race([
      encontrada.waitFor({ timeout: 30000 }),
      noEncontrada.waitFor({ timeout: 30000 }),
    ]);

    if (!(await encontrada.count())) {
      await salir(3, {
        ...base,
        ok: false,
        error: 'no_encontrada',
        mensaje: 'Shalom no encontró la orden: revisar el número y el código del ticket.',
      });
    }

    // Shalom responde en dos pasos: primero pinta la tarjeta con el título vacío
    // y una fecha provisional; el estado real llega después, en otra respuesta.
    // Leer antes de que haya título devuelve un estado falso.
    const tarjeta = encontrada.locator('xpath=ancestor::*[4]');
    const conEstado = await tarjeta
      .locator('.text-4xl')
      .filter({ hasText: /\S/ })
      .first()
      .waitFor({ timeout: 30000 })
      .then(() => true, () => false);
    if (!conEstado) {
      await salir(4, {
        ...base,
        ok: false,
        error: 'sin_estado',
        mensaje: 'Shalom encontró la orden pero no mostró su estado: no se pudo consultar.',
      });
    }

    const leido = await encontrada.evaluate((nodo) => {
      let tarjeta = nodo;
      for (let i = 0; i < 4 && tarjeta.parentElement; i += 1) tarjeta = tarjeta.parentElement;
      const texto = (el) => (el ? el.innerText.replace(/\s+/g, ' ').trim() : null);
      return {
        titulo: texto(tarjeta.querySelector('.text-4xl')),
        detalle: texto(tarjeta.querySelector('p.text-silver-title')),
        desde: texto(nodo.nextElementSibling),
      };
    });

    // El estado es el título que publica Shalom, nunca la barra de avance: sus
    // tramos llevan el mismo color estén o no completos.
    // Se compara sin distinguir mayúsculas: el texto leído depende del CSS.
    const etapa = ETAPAS.find((e) => e.toLowerCase() === leido.titulo.toLowerCase());
    const estado = etapa || leido.titulo;
    // Fuera de las cuatro etapas hay avisos («Demora de envíos»): traen una
    // indicación útil, pero su fecha es la provisional, no la del aviso.
    const esEtapa = Boolean(etapa);
    // Un aviso que trae un documento de identidad no se muestra sin pedirlo.
    const nombraPersona = /\bDNI\b|\b\d{8,12}\b/i.test(leido.detalle || '');

    const fecha = (t) => (t && t.match(/(\d{2}\/\d{2}\/\d{2}) a las (\d{2}:\d{2})/)) || null;
    const desde = esEtapa ? fecha(leido.desde) : null;
    const entrega = estado === 'Entregado' ? fecha(leido.detalle) : null;

    await salir(0, {
      ...base,
      ok: true,
      estado,
      etapas: ETAPAS,
      estado_desde: desde ? `${desde[1]} ${desde[2]}` : null,
      entregado_el: entrega ? `${entrega[1]} ${entrega[2]}` : null,
      ...(esEtapa ? {} : { aviso: nombraPersona ? null : leido.detalle }),
      // El detalle de Shalom nombra a quien recogió y su DNI: solo bajo pedido explícito.
      ...(banderas.has('--con-destinatario') ? { detalle: leido.detalle } : {}),
    });
  } catch (error) {
    await salir(4, {
      ...base,
      ok: false,
      error: 'sin_respuesta',
      mensaje: String(error.message || error).split('\n')[0],
    });
  }
})();
