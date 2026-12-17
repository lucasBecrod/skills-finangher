# Skills de Finangher

Skills de código abierto para que tu agente (Claude) haga tareas del día a día
de un negocio peruano. Las publica [Finangher](https://finangher.com) y son
gratis: úsalas, cópialas y mejóralas.

| Skill | Qué hace |
|---|---|
| [`rastrear-envio`](rastrear-envio/) | Le das a Claude el número de orden y el código de tu ticket de Shalom y te responde en qué estado está el envío. |
| [`registrar-venta`](registrar-venta/) | Le pides a Claude una boleta o factura y la arma en tu Finangher, te muestra el resumen, la emite con tu «sí» y le envía el PDF a tu cliente. |
| [`integrar-compras`](integrar-compras/) | Claude trae a tu Finangher las facturas de compra que SUNAT ya conoce, ubica cada producto en tu catálogo, te muestra cómo va a quedar y registra con tu «sí». Tu stock se actualiza. |
| [`activar-facturacion`](activar-facturacion/) | Claude te guía para activar la facturación electrónica en tu Finangher: primero pide contigo el certificado gratuito de SUNAT y, solo si SUNAT no te lo da, usa un PSE. Termina con tu primera boleta aceptada. Incluye un [manual en PDF](activar-facturacion/manual/manual-activar-facturacion.pdf) para ti. |
| [`emitir-guia`](emitir-guia/) | Le pides a Claude la guía de remisión de tus facturas de compra: junta las del mismo proveedor en una sola guía, te pregunta de dónde sale la carga, quién la lleva y cuánto pesa, y la emite con tu «sí». La guía desde la compra llega a Finangher con la próxima actualización. |
| [`despachar-pedido`](despachar-pedido/) | Claude en el grupo de WhatsApp de tu equipo: después de la venta (que hace `registrar-venta`, también desde una proforma y con anticipo), cada uno le escribe «@Claude» y él emite la guía y el rótulo, guarda el envío de Shalom, te avisa cuando llegó y emite la factura final que descuenta el anticipo. Te muestra cada documento como mensaje y lo emite con tu «sí». |
| [`despachar-en-tanda`](despachar-en-tanda/) | Claude revisa varios pedidos, señala datos faltantes y posibles repetidos, y descarga el Excel de Shalom y el PDF de rótulos de la tanda que elijas. |
| [`comunicarse-en-grupos-de-whatsapp`](comunicarse-en-grupos-de-whatsapp/) | Cómo habla tu agente en el grupo de WhatsApp de tu equipo: explica con notas de voz, avisa con una o dos oraciones, muestra lo exacto (ítems y montos) como texto, manda capturas como evidencia y pide tu «sí» antes de emitir. Solo responde cuando lo nombran o le contestan, y nunca repite lo mismo en dos formatos. |
| [`cuadrar-yapes`](cuadrar-yapes/) | Claude cruza las notificaciones de Yape del celular del dueño con las fotos que tu equipo manda al grupo de WhatsApp, por monto, hora y código de seguridad. Te avisa qué Yape llegó sin foto y qué foto no tiene Yape, y te propone la boleta de cada Yape que cuadra (la emite `registrar-venta` con tu «sí»). |
| [`organizar-catalogo`](organizar-catalogo/) | Le das a Claude tu lista de productos (Excel, PDF, foto de tu cuaderno o lista de precios) y la ordena para Finangher según cómo vendes: unidad y caja, kilo y saco, talla y color, conjuntos con sus piezas. Te entrega tu catálogo organizado; si es chico lo registra con tu «sí», empezando por 3 productos de prueba, y si es grande lo carga el equipo de Finangher. |

¿Qué necesidades del negocio ya cubren las skills y cuáles faltan? Ver el
[mapa de necesidades](MAPA-DE-NECESIDADES.md).

Las skills que todavía no están listas viven en
[`en-construccion/`](en-construccion/).

## rastrear-envio

Claude consulta la página pública de rastreo de Shalom
(`shalom.com.pe/rastrea`) con los dos datos impresos en el ticket y te
responde el estado: En origen, En tránsito, En destino o Entregado, con sus
fechas.

- **No pide contraseña** ni inicia sesión en Shalom Pro.
- **Solo consulta.** No crea guías ni modifica nada.
- La consulta tarda unos segundos y no abre ninguna ventana.

### Qué necesitas

- [Claude Code](https://claude.com/claude-code), en la aplicación de escritorio o en la terminal.
- [Node.js](https://nodejs.org) 18 o más reciente.
- El ticket del envío: **número de orden** y **código** de 4 caracteres.

### Instalar

La forma fácil: abre Claude Code y pídeselo.

> Instala la skill rastrear-envio de https://github.com/lucasBecrod/skills-finangher

A mano:

```bash
git clone https://github.com/lucasBecrod/skills-finangher.git
mkdir -p ~/.claude/skills
cp -r skills-finangher/rastrear-envio ~/.claude/skills/
cd ~/.claude/skills/rastrear-envio
npm install playwright
npx playwright install chromium
```

Abre una conversación nueva en Claude Code para que cargue la skill.

### Usar

Escríbele a Claude como le escribirías a una persona:

> ¿Dónde está mi pedido de Shalom? Orden 100000000, código AB12

También puedes correr el guion directamente:

```bash
node ~/.claude/skills/rastrear-envio/scripts/rastrear-shalom.js 100000000 AB12
```

### Límites que debes conocer

- Probado en una computadora personal (Mac). No está probado en servidores en la nube.
- Consulta un pedido a la vez, cuando alguien pregunta. No está hecho para revisar cientos de pedidos seguidos.
- Si Shalom cambia su página, la skill avisa que no pudo consultar; no inventa un estado.
- La página de Shalom muestra el nombre y el DNI de quien recogió. La skill no los repite salvo que se lo pidas.
- El número de orden y el código permiten ver el estado de ese envío: no los publiques.

Este proyecto no es de Shalom ni está afiliado a Shalom. Usa su página pública
de rastreo igual que lo haría una persona.

## registrar-venta

Le pides a Claude una boleta o una factura como se lo pedirías a una persona, y
Claude la arma en tu Finangher. Antes de emitir te muestra un resumen fijo y
espera tu «sí».

- **Revisa que el pedido esté completo.** Si falta el producto, el cliente, el
  comprobante o la forma de pago, te lo pregunta en un solo mensaje.
- **No decide tus impuestos.** Usa lo que tu negocio ya tiene configurado en
  Finangher y verifica la línea de impuestos antes de vender.
- **Solo emite con tu confirmación**, y pulsa «Vender» una sola vez.
- **No pide ni escribe contraseñas.** Tú inicias sesión; Claude opera tu sesión.
- Al terminar te ofrece enviarle el PDF a tu cliente por WhatsApp.
- No emite notas de crédito ni anula comprobantes.

### Qué necesitas

- Una cuenta en [Finangher](https://finangher.com) con tu negocio configurado:
  productos en el catálogo y, si vas a emitir comprobantes, la facturación
  electrónica activada.
- Un Claude que pueda operar tu navegador con tu sesión iniciada (por ejemplo,
  Claude con su extensión para Chrome, o Claude Code con una herramienta de
  navegador).

### Instalar

Abre Claude Code y pídeselo:

> Instala la skill registrar-venta de https://github.com/lucasBecrod/skills-finangher

A mano:

```bash
git clone https://github.com/lucasBecrod/skills-finangher.git
mkdir -p ~/.claude/skills
cp -r skills-finangher/registrar-venta ~/.claude/skills/
```

No tiene dependencias que instalar: son instrucciones para Claude.

### Usar

> Emite una boleta de 2 polos talla M al DNI 40000001, pagó por Yape

La primera vez Claude lee de Finangher cómo está configurado tu negocio y te
pide confirmar una sola cosa: si tus ventas llevan IGV o están exoneradas.

### Límites que debes conocer

- Probada en computadora, en `finangher.com`, emitiendo boletas al contado. Lo
  que todavía no está probado (crédito, adelantos, operaciones gratuitas o de
  exportación, moneda distinta de soles) está listado en la propia skill, y en
  esos casos Claude siempre te pide confirmación.
- La instalación desde cero en otra computadora no está probada.
- Un comprobante emitido no se borra: se corrige con otro comprobante. Por eso
  la skill pregunta antes de emitir.
- Si Finangher cambia una pantalla, Claude lee lo que ve y se detiene ante la
  duda; no adivina.

## integrar-compras

Cuando un proveedor te factura con tu RUC, esa compra ya está en SUNAT, completa.
Con esta skill Claude la trae a tu Finangher, ubica cada producto de la factura
en tu catálogo, te muestra cómo va a quedar y registra la compra cuando le dices
«sí». Tu stock sube con lo que compraste.

- **No toma fotos ni copia la factura.** Usa la que tu proveedor ya emitió.
- **Te pregunta lo que el sistema no puede saber:** cómo pagaste y a qué
  producto tuyo corresponde un ítem cuando hay duda.
- **Solo registra con tu confirmación**, y pulsa «Registrar» una sola vez.
- **Respeta la unidad de la factura:** si viene en sacos, registra sacos; si
  viene en kilos, registra kilos.
- **No pide ni escribe contraseñas ni tu Clave SOL.** Tú inicias sesión; Claude
  opera tu sesión.
- No edita ni elimina compras ya registradas, y no declara impuestos.

### Qué necesitas

- Una cuenta en [Finangher](https://finangher.com) con tu negocio configurado:
  tus productos en el catálogo y tu cuenta de SUNAT conectada.
- Un Claude que pueda operar tu navegador con tu sesión iniciada (por ejemplo,
  Claude con su extensión para Chrome, o Claude Code con una herramienta de
  navegador).

### Instalar

Abre Claude Code y pídeselo:

> Instala la skill integrar-compras de https://github.com/lucasBecrod/skills-finangher

A mano:

```bash
git clone https://github.com/lucasBecrod/skills-finangher.git
mkdir -p ~/.claude/skills
cp -r skills-finangher/integrar-compras ~/.claude/skills/
```

No tiene dependencias que instalar: son instrucciones para Claude.

### Usar

> Registra esta compra: la factura de mi proveedor de alimento, la pagué por Yape

También puedes pedirle el panorama: «¿qué compras tengo sin registrar?».

### Límites que debes conocer

- Probada en computadora, en `finangher.com`, con facturas de mercadería de 2 y
  3 líneas, con presentaciones (sacos y kilos) y pago al contado. Armar una
  compra así toma alrededor de un minuto; con abrir la factura, confirmar y
  comprobar, de 2 a 3 minutos.
- Sirve para las compras del día o de la semana. Un mes entero atrasado se
  trabaja por partes.
- Todavía no está probada con facturas de muchas líneas, líneas gratuitas
  (bonificaciones), notas de crédito, ni subiendo el XML de una factura que
  llegó sin detalle. En esos casos Claude se detiene y te pregunta.
- SUNAT solo conoce las facturas emitidas con tu RUC. Una boleta simple o una
  compra sin comprobante no aparecen.
- Una compra registrada con factura no se edita. Por eso la skill revisa cada
  producto antes de registrar.
- La instalación desde cero en otra computadora no está probada.

## activar-facturacion

Claude te acompaña desde cero hasta tu primera boleta aceptada por SUNAT. Primero
pide contigo el certificado gratuito de SUNAT; solo si SUNAT no te lo da, usa
un PSE. Te dicta los pasos uno por uno y cada dato que sale de SUNAT lo deja en
Finangher en seguida, para que no se confundan tus contraseñas.

- **Lo que pasa en SUNAT lo haces tú,** con tu Clave SOL. Claude te dice qué
  pulsar y lee contigo lo que ves.
- **No pide ni escribe tus claves:** ni la Clave SOL, ni la del usuario
  secundario, ni la contraseña del certificado.
- **Termina con tu primera boleta real,** emitida con tu «sí».
- **Al terminar, emite tu primera boleta con [`registrar-venta`](registrar-venta/).**
  Si no la tienes, Claude te ofrece instalarla.
- Trae un [manual en PDF](activar-facturacion/manual/manual-activar-facturacion.pdf)
  con los mismos pasos, para que lo tengas a mano.

### Qué necesitas

- Tu RUC y tu Clave SOL principal.
- Una cuenta en [Finangher](https://finangher.com) con tu negocio.
- Un Claude que pueda operar tu navegador con tu sesión iniciada.

### Instalar

> Instala la skill activar-facturacion de https://github.com/lucasBecrod/skills-finangher

A mano:

```bash
git clone https://github.com/lucasBecrod/skills-finangher.git
mkdir -p ~/.claude/skills
cp -r skills-finangher/activar-facturacion ~/.claude/skills/
```

### Usar

> Quiero activar mi facturación electrónica en Finangher

### Límites que debes conocer

- Todavía no está probada de punta a punta con un negocio nuevo. Los pasos
  salen de las pantallas actuales de Finangher y de activaciones reales hechas
  a mano.
- Los menús de SUNAT cambian. Si una opción no aparece, Claude te pide una
  captura y se detiene antes de adivinar.
- No sirve para quien SUNAT obliga a emitir por OSE (principales
  contribuyentes, agentes de retención o percepción).
- Con tu certificado, SUNAT te habilita desde el día siguiente; con el PSE,
  desde la fecha de inicio que elijas. Tu primera boleta puede salir recién ese
  día.

## emitir-guia

Cuando traes mercadería que le compraste a un proveedor, la carga viaja con su
guía de remisión. Con esta skill Claude arma esa guía en tu Finangher desde tus
compras: junta en una sola guía, con motivo Compra, las facturas del mismo
proveedor que viajan juntas.

- **Lo que Finangher ya sabe se llena solo:** proveedor, facturas, productos,
  cantidades y la dirección de llegada.
- **Te pregunta en un solo mensaje lo que solo tú sabes:** de dónde sale
  realmente la mercadería, quién la lleva, el peso (si todo va en kilos te
  propone la suma) y el día de salida.
- **Solo emite con tu confirmación**, y pulsa «Emitir guía» una sola vez.
- **No pide ni escribe contraseñas.** Tú inicias sesión; Claude opera tu sesión.
- Te entrega el PDF y te recuerda que el transportista lo necesita antes de
  salir.

### Qué necesitas

- Una cuenta en [Finangher](https://finangher.com) con la guía de remisión
  configurada y tus compras registradas con su factura (puedes traerlas con
  [`integrar-compras`](integrar-compras/)).
- Un Claude que pueda operar tu navegador con tu sesión iniciada.

### Instalar

> Instala la skill emitir-guia de https://github.com/lucasBecrod/skills-finangher

A mano:

```bash
git clone https://github.com/lucasBecrod/skills-finangher.git
mkdir -p ~/.claude/skills
cp -r skills-finangher/emitir-guia ~/.claude/skills/
```

No tiene dependencias que instalar: son instrucciones para Claude.

### Usar

> Haz la guía de mis tres facturas de alimento, las trae un transportista mañana

### Límites que debes conocer

- **La guía desde la compra («Trasladar mercadería») llega a finangher.com con
  la próxima actualización.** Mientras tanto, si Claude no ve el botón, te
  avisa y no inventa pasos.
- Probada en un ambiente de prueba: una guía con motivo Compra, tres facturas
  del mismo proveedor, 18 productos en kilos y empresa de transporte. Todavía
  no está probada la guía desde una venta, el transporte con vehículo propio
  ni otros motivos (devoluciones, traslados entre tus locales).
- Facturas de proveedores distintos van en guías distintas.
- Con empresa de transporte, Finangher pide su RUC y el registro MTC; no pide
  placa ni conductor.
- Una guía emitida no se edita: se corrige con otra guía. Por eso la skill
  pregunta antes de emitir.

## despachar-en-tanda

Antes de empacar, Claude revisa los pedidos de **Operaciones › En Curso**.
Te dice cuáles necesitan una corrección, cuáles parecen repetidos y cuántos
entran en cada archivo. Tú decides si salen también los atrasados o los que
tienen un cobro pendiente.

### Qué necesitas

Una sesión abierta en [Finangher](https://finangher.com) con acceso a los
pedidos y un Claude que pueda operar tu navegador. Los archivos contienen
datos personales y quedan en tu dispositivo.

### Instalar

> Instala la skill despachar-en-tanda de https://github.com/lucasBecrod/skills-finangher

A mano, desde una copia del repositorio, sin dependencias adicionales.

```bash
mkdir -p ~/.claude/skills
cp -r despachar-en-tanda ~/.claude/skills/
```

### Usar

> Revisa los pedidos de hoy y dime cuáles podrían estar repetidos.

> Descarga el Excel de Shalom y los rótulos de los pedidos que marqué.

### Límites que debes conocer

- El Excel admite hasta 50 pedidos por archivo y hoy solo está disponible
  para Shalom. El PDF puede incluir otros métodos de entrega.
- Claude no edita pedidos, imprime, comparte archivos ni los sube a la agencia.
- El recorrido inicial se hizo con pedidos ficticios en un entorno de prueba.
  La guía actualizada para la barra de despacho aún no se ha probado de
  punta a punta en un negocio real.

## cuadrar-yapes

**Antes de usarla:** para que Claude emita las boletas, tu negocio tiene que
estar en Finangher con la facturación electrónica activada y pasar por la
reunión de activación. Escríbenos desde
[finangher.com/precios](https://finangher.com/precios) y te guiamos paso a paso
(recomendado). También puedes activarla por tu cuenta con
[`activar-facturacion`](activar-facturacion/).

### ¿Y si no quieres hacerlo tú? El agente Nodo

Esta skill la usas tú desde tu computadora con Claude. Si prefieres que alguien
lo haga por ti todos los días, existe **Nodo**, el agente de Finangher:

- **Vive en el grupo de WhatsApp de tu negocio.** Ve las fotos de los Yapes que
  manda tu equipo y las cruza con los Yapes que llegaron a tu celular.
- **Te avisa en el mismo grupo** qué Yape llegó sin foto y qué foto no tiene Yape.
- **Te propone la boleta** de cada venta que cuadra y la emite solo cuando tú
  dices «sí».
- **No mueve dinero ni pide contraseñas.** Solo anota en Finangher, la memoria
  de tu negocio.

Nodo está en lista de espera. Apúntate en
[finangher.com/agente-ia](https://finangher.com/agente-ia) y te avisamos cuando
esté listo para tu negocio.

Claude cruza dos listas: las notificaciones de Yape que llegaron al celular del
dueño y las fotos de la pantalla del cliente que tu equipo manda al grupo de
WhatsApp. Te dice cuántos cuadran, qué Yape llegó sin foto, qué foto no tiene
Yape y qué está en duda.

- **Cruza por monto, hora y código de seguridad.** Los Yapes que vienen de otro
  banco no traen código: cruzan por monto y hora y se marcan «sin código».
- **No inventa:** si dos pagos se parecen, te pregunta.
- **Te propone la boleta** de cada Yape que cuadra; la emite
  [`registrar-venta`](registrar-venta/) solo con tu «sí».
- **No se conecta a Yape ni pide contraseñas.**

### Qué necesitas

- Una app en el celular del dueño que escuche las notificaciones de Yape y las
  exporte como lista (o capturas de la bandeja de notificaciones).
- Las fotos del grupo de WhatsApp del día.

### Instalar

> Instala la skill cuadrar-yapes de https://github.com/lucasBecrod/skills-finangher

A mano:

```bash
git clone https://github.com/lucasBecrod/skills-finangher.git
mkdir -p ~/.claude/skills
cp -r skills-finangher/cuadrar-yapes ~/.claude/skills/
```

### Usar

> Cuadra los Yapes de hoy: la lista está en notificaciones.txt y las fotos en fotos/

### Límites que debes conocer

- La app que escucha depende de que el celular del dueño esté prendido y con
  internet. Si se apagó, faltarán notificaciones.
- Probada con datos simulados (10 Yapes en un día, con Haiku): encontró el Yape
  sin foto y la foto sin Yape, por unos US$ 0,02. Con fotos reales, más
  borrosas, espera más casos dudosos.
- Solo Yape: no revisa Plin, transferencias ni efectivo.

## organizar-catalogo

Tienes tus productos en un Excel, en un PDF o en un cuaderno. Con esta skill
Claude los ordena para Finangher según **cómo vendes**: la unidad y la caja, el
kilo y el saco, la talla y el color, el conjunto y sus piezas. Adentro está lo
que aprendimos cargando catálogos reales: una licorería con bodega, una tienda
de alimentos para animales, agroveterinarias, ferreterías, una boutique de ropa
y una florería, entre otros.

- **Primero ordena, después carga.** Te entrega un archivo con tu catálogo
  organizado y la lista de lo que decidió contigo.
- **Te pregunta lo que solo tú sabes:** si tus precios incluyen IGV, en qué
  unidad vendes, qué se vende suelto y qué se muestra en tu tienda.
- **No inventa precios.** Un producto sin precio se carga oculto: visible con
  precio 0 se estaría ofreciendo gratis.
- **Las presentaciones son variantes, no productos repetidos:** el saco y el
  kilo son el mismo producto.
- **No vuelve a crear lo que ya cargaste.** Lo que cambiaste en la app manda
  sobre tu archivo viejo.
- **Catálogo chico:** Claude lo registra en tu Finangher con tu sesión,
  empezando por 3 productos de prueba que tú revisas.
- **Catálogo grande:** escríbenos, envías el archivo organizado y el equipo de
  Finangher lo revisa y lo carga. Cuesta S/ 99 como servicio suelto y va
  incluido en la puesta en marcha (detalle en
  [finangher.com/precios](https://finangher.com/precios)).
- **Fotos:** revisas qué foto va en cada producto y se suben una por una por
  la pantalla, comprobando que cada foto se vea: pocas, Claude con tu
  navegador; muchas, un script que corres en tu computadora con el texto de
  «Copiar catálogo» (trae tus costos: se queda en tu computadora), empezando
  por 3 de prueba.
- **No pide ni escribe contraseñas.** Tú inicias sesión; Claude opera tu sesión.
- Al terminar te devuelve tu lista con el estado de cada fila.

### Qué necesitas

- Tu lista de productos, como la tengas: Excel, CSV, PDF, foto de un cuaderno,
  lista de precios o el reporte de tu sistema anterior.
- Para registrar por pantalla: una cuenta en [Finangher](https://finangher.com)
  y un Claude que pueda operar tu navegador con tu sesión iniciada (por
  ejemplo, Claude con su extensión para Chrome, o Claude Code con una
  herramienta de navegador).
- Solo para ordenar tu lista no necesitas nada más.

### Instalar

> Instala la skill organizar-catalogo de https://github.com/lucasBecrod/skills-finangher

A mano:

```bash
git clone https://github.com/lucasBecrod/skills-finangher.git
mkdir -p ~/.claude/skills
cp -r skills-finangher/organizar-catalogo ~/.claude/skills/
```

No tiene dependencias que instalar: son instrucciones para Claude. Solo para
subir muchas fotos con el script hacen falta Google Chrome y, una vez,
`npm i playwright` en la carpeta de la skill (detalle en la propia skill).

### Usar

> Organiza mi catálogo para Finangher: te paso mi lista de precios en Excel

También sirve para una duda puntual: «¿cómo cargo un alimento que vendo por
kilo y por saco?».

### Límites que debes conocer

- Todavía no está probada de punta a punta con un negocio nuevo. Las reglas
  salen de cargas reales hechas con el equipo de Finangher.
- Registrar por pantalla es para catálogos chicos: cada producto toma varios
  pasos. Con cientos de productos, Claude te entrega el archivo organizado y lo
  carga el equipo: escríbenos por el enlace **Soporte** del menú de Finangher o
  desde [finangher.com/precios](https://finangher.com/precios).
- Las fotos van una por una, también con el script: abre cada producto como
  lo harías tú. El script se probó contra un Finangher de prueba en una
  computadora; en finangher.com inicias sesión tú, a mano, en la ventana que
  abre. Un producto que ya existe en el catálogo global de Finangher llega con
  su foto, y Claude revisa qué muestra.
- No copia el stock de tu sistema anterior ni cambia precios en bloque.
- Lo que sabe de cada tipo de negocio viene de pocas cargas: te propone cómo
  organizarlo y tú confirmas. Restaurantes, farmacias y negocios de solo
  servicios todavía no tienen reglas propias.
- El código de producto SUNAT solo lo escribe si lo verificó en el catálogo
  oficial; si no, lo deja vacío para verlo con tu contador.
- Si Finangher cambia una pantalla, Claude lee lo que ve y se detiene ante la
  duda; no adivina.

## Licencia

[MIT](LICENSE). Hecho por Finangher.
