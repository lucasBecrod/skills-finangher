---
name: organizar-catalogo
description: >
  Organizar el catálogo de un negocio para Finangher a partir de lo que el dueño
  ya tiene: un Excel, un CSV, un PDF, la foto de un cuaderno o una lista de
  precios. Claude entiende la lista, la ordena según cómo vende el negocio
  (unidad y caja, kilo y saco, talla y color, conjuntos con sus piezas,
  servicios), cierra las dudas con el dueño y entrega un archivo de catálogo
  organizado. Los catálogos chicos los registra en Finangher con la sesión del
  dueño, empezando por 3 productos de prueba, y les pone sus fotos por la
  pantalla; los grandes los carga el equipo de Finangher con ese archivo. Usar cuando pidan "organiza mi catálogo",
  "carga mis productos", "pasa mi lista de precios a Finangher", "sube mi Excel
  de productos", "tengo mis productos en un cuaderno", "cómo cargo tallas y
  colores", "ordena mis productos por categorías", "ponle fotos a mis productos". No inventa precios, no
  vuelve a crear lo que ya está cargado y no guarda nada sin el «sí» del dueño.
---

# /organizar-catalogo — Tu lista de productos, ordenada para vender

Nace de más de diez cargas reales de 2026: una tienda de alimentos para
animales, agroveterinarias, una florería, una boutique de ropa, una tienda de
ropa de cama, ferreterías, una licorería con bodega y una imprenta, entre
otras. En todas pasó lo mismo: escribir los productos fue lo fácil. Lo difícil
fue decidir **cómo** se organiza cada uno para que después se venda, se compre
y se cuente sin enredos.

## La necesidad

«Tengo mis productos en un Excel (o en un cuaderno) y quiero tenerlos en
Finangher, bien puestos, para vender desde hoy.»

Una lista de precios no es un catálogo. La misma fila «Alimento X 40 KG —
S/ 120 — S/ 3.50» esconde tres decisiones: que se vende por kilo, que el saco
es una presentación del mismo producto y que el peso no va en el nombre. Esta
skill toma esas decisiones con el dueño, una vez, antes de cargar.

## Principio rector

**Primero se organiza, después se carga.** Un catálogo mal organizado se paga
todos los días: productos repetidos, stock que no cuadra entre saco y kilo,
tallas que no se encuentran. Por eso el trabajo empieza por entender cómo vende
el negocio y termina con un archivo que el dueño revisó.

**El dueño decide su negocio; Claude ordena.** Tildes, mayúsculas y errores de
tipeo los corrige Claude. Precios, unidades y qué se vende suelto o cerrado los
decide el dueño. Nunca se inventa un precio para completar una fila.

**Cargar suma, no reemplaza.** Lo que ya está en Finangher no se vuelve a
crear. Desde que se cargó, el dueño siguió trabajando en la app: cambió precios,
vendió, corrigió nombres. La app manda sobre el archivo viejo.

## Tres caminos según el tamaño

| Camino | Para qué | Qué hace Claude |
|---|---|---|
| **A · Organizar** | Siempre, con cualquier tamaño | Entiende la fuente, la ordena y entrega el **archivo de catálogo organizado** más la **lista de decisiones** cerradas con el dueño |
| **B · Registrar por pantalla** | Catálogos chicos | Con la sesión del dueño, registra en «Mi catálogo» producto por producto, empezando por **3 de prueba** que el dueño revisa |
| **C · Carga por el equipo de Finangher** | Catálogos grandes | El dueño envía el archivo organizado a Finangher y el equipo lo carga. Claude prepara el archivo y, al terminar, ayuda a revisar |

El camino B cuesta alrededor de 20 acciones en pantalla por cada producto con
una variante. Sirve para unas pocas decenas de productos, por tandas y con un
cierre después de cada tanda. Con cientos de productos se propone el camino C;
la decisión es del dueño.

Para el camino C, el dueño escribe a Finangher por el enlace **Soporte** del
menú de la app, o desde [finangher.com/precios](https://finangher.com/precios),
y adjunta el archivo organizado. Claude no envía el archivo por su cuenta.

**Cuánto cuesta el camino C:** la carga de catálogo es un servicio suelto de
**S/ 99** (incluye revisar el archivo y subir el catálogo). Va incluida en la
**puesta en marcha de S/ 314** para quien empieza con Finangher. El precio
vigente está siempre en [finangher.com/precios](https://finangher.com/precios);
si cambia, manda esa página. Los caminos A y B no tienen costo.

## Qué necesita el agente

- **La fuente**, tal como la tiene el dueño: Excel, CSV, PDF, foto de un
  cuaderno, lista de precios, el reporte de su sistema anterior o el estado de
  cuenta de un proveedor.
- Para el camino B: la **sesión de Finangher iniciada por el dueño** en el
  navegador. El agente **no pide ni escribe contraseñas**.
- Poder crear un archivo de hoja de cálculo (Excel o CSV) para entregar.

## Capas de conocimiento

| Capa | Qué contiene | De dónde sale |
|---|---|---|
| **Sistema** | Cómo guarda Finangher un producto: unidad, variantes, composición, categorías, visibilidad | La trae la skill: [references/archivo-organizado.md](references/archivo-organizado.md) y [references/registrar-por-pantalla.md](references/registrar-por-pantalla.md) |
| **Giro** | Cómo se organiza según cómo vende el negocio | [references/por-giro.md](references/por-giro.md). Propone; el dueño confirma |
| **Negocio** | Lo que ya hay en «Mi catálogo», cómo trata el IGV, sus categorías | **Se lee de Finangher** |
| **Decisiones** | Precio, unidad de venta, suelto o cerrado, qué se muestra en la tienda | **Las dice el dueño.** Se anotan con fecha y no se vuelven a preguntar |

## Cómo se organiza según cómo vende el negocio

No importa cómo se llama el rubro: importa cómo vende. Estos son los casos que
ya se cargaron de verdad; el detalle, las trampas y de dónde sale cada uno
están en [references/por-giro.md](references/por-giro.md).

| Cómo vende | Ejemplo | Cómo se organiza |
|---|---|---|
| **Unidad y caja** | Bodega, abarrotes, licorería | Producto por unidad; la caja, el pack y el six pack son variantes que dicen cuántas unidades traen. Si solo vende la caja, no se inventa un precio por unidad |
| **Kilo y saco** | Alimentos a granel | Producto por kilo; el saco es una variante con sus kilos y su precio. El peso sale del nombre. La unidad base es la más fina |
| **Envases con su tamaño** | Agroveterinaria, productos envasados | Cada envase cerrado con precio propio es un producto (250 ml y 1 L). Un sobre suelto no es granel |
| **Talla y color** | Ropa y calzado | Producto = modelo + color; variante = talla. Pocas variantes por producto. Accesorios sin talla, simples |
| **Medidas** | Ropa de cama | Un producto con variantes por medida. Queen no siempre es 2 plazas. Un juego cerrado no se parte en piezas |
| **Unidades varias** | Ferretería y materiales | Cada familia en su unidad: arena por metro cúbico, cemento por bolsa, fierro por varilla, alambre por kilo, ladrillo por unidad con Ciento y Millar |
| **El conjunto y sus piezas** | Florería, regalos, kits, combos | Composición: primero las piezas, después el conjunto, con lo que lleva **un** conjunto. Lo que el cliente elige se agrega al vender |
| **Su trabajo** | Servicios y negocios mixtos | Servicio, sin stock. El delivery y el flete son servicios, no productos |

Un negocio puede usar varios a la vez. Si no encaja en ninguno (restaurante,
farmacia, hospedaje), no hay todavía una carga real que lo sostenga: se propone
lo más cercano y se confirma todo con el dueño.

## Paso 0 · Conocer el negocio y lo que ya tiene

1. Leer `~/.finangher/negocio.md` si existe (la ficha que comparten las skills
   de Finangher) y `~/.finangher/bitacora.md`.
2. Preguntar **cómo vende**, con las dos preguntas de
   [references/por-giro.md](references/por-giro.md): qué vende y en qué
   medida lo entrega (por unidad, por kilo, por talla, armado).
3. Si hay sesión, abrir **Mi catálogo** y mirar qué productos ya existen y
   qué categorías tiene la tienda. Eso define qué es nuevo.
4. Comprobar que el negocio tiene su rubro elegido: en **Configuración ›
   Tienda virtual**, la fila **Categoría**. Con el rubro, Finangher puede
   sugerir productos «Usado por negocios como el tuyo». Si falta, decírselo al
   dueño; no cambiarlo sin su «sí».

## Paso 1 · Entender la fuente

**El original no se toca.** Se trabaja sobre una copia y se guarda el nombre
exacto de cada fila para poder volver a ella.

Antes de ordenar, entender qué dice cada columna. Lo que más engaña:

- **Dos precios en la misma fila.** Suele ser el precio del bloque (saco, caja,
  pack) y el precio de la unidad suelta. La unidad suelta no siempre es el
  kilo: puede ser un huevo, un par, un sobre.
- **Una columna «cargado» o «estado».** Dice lo que alguien anotó alguna vez,
  no lo que hay hoy en la app.
- **Filas que no son productos:** el delivery o el flete (son servicios),
  comodines como «producto no encontrado», notas de compra escritas en el
  lugar del nombre.
- **El stock del sistema anterior.** Los negativos y los ceros suelen ser
  ventas sin ingreso anotado. No se carga como conteo real salvo que el dueño
  lo haya contado.
- **Un costo en cero o casi cero** es un casillero de relleno, no un costo.

Contar por separado: filas de la fuente, productos, variantes, conjuntos con
piezas. Esos conteos se comparan al final.

## Paso 2 · Organizar

Cada producto toma una de estas formas. Son respuestas a preguntas distintas y
no se mezclan:

| Forma | Qué significa | Ejemplo |
|---|---|---|
| **Individual** | Un artículo que se vende tal cual | Cemento en bolsa |
| **Con variantes** | Opciones o presentaciones del mismo artículo | Alimento por kilo y por saco · Polo en talla S, M, L |
| **Con composición** | Varios productos distintos forman uno | Ramo = flores + papel + cinta |
| **Categoría** | Dónde se encuentra en la tienda | «Ropa», «Ramos», «Tubos y conexiones» |

Reglas que valen para cualquier negocio:

- **Las presentaciones son variantes del mismo producto, no productos
  repetidos.** Saco de 15 kg y saco de 22 kg del mismo alimento son un producto
  con dos variantes.
- **La unidad base es la más fina.** Si la granola se vende en bolsas de 100,
  300 y 1000 gramos, la base es el gramo; nunca el kilo con 0.1 y 0.3. Cada
  presentación trae una o más unidades base, nunca una fracción.
- **Un envase cerrado con precio propio es un producto aparte.** Un frasco de
  250 ml y uno de 1 litro no son «cantidades» uno del otro.
- **Nombres repetidos después de limpiar avisan algo.** O son el mismo
  producto en varias presentaciones (se unen), o son productos distintos a los
  que les falta la medida en el nombre (se separan). Nunca quedan dos productos
  con el mismo nombre.
- **Toda categoría dice qué es el producto, no su marca:** «Agua», no «Agua
  <marca>». Ningún producto que se vende queda sin categoría.

El detalle por tipo de negocio está en
[references/por-giro.md](references/por-giro.md); las reglas de nombres y las
columnas del archivo, en
[references/archivo-organizado.md](references/archivo-organizado.md).

**Productos que ya existen en Finangher.** Al agregar un producto, Finangher
busca primero en su catálogo global, que comparten los negocios. Si el mismo
producto ya está, se reutiliza y llega con su nombre y su foto. Dos cuidados:

- **Mismo producto o no.** Si cambia la marca, la medida o el empaque, no es
  el mismo: se pregunta al dueño. Nunca se adopta «el parecido».
- **La foto llega con sus errores.** Antes de darla por buena, mirar qué
  muestra: que sea ese producto y no otro del mismo nombre.

## Paso 3 · Cerrar las decisiones con el dueño

| Lo decide Claude, y lo anota | Lo decide el dueño |
|---|---|
| Tildes, mayúsculas, espacios, errores de tipeo | El precio de cada producto y de cada presentación |
| Unidades escritas de varias formas (`x 20 Ml` → `20ml`) | La unidad en que se vende |
| Palabras pegadas (`12 UNID.ESTUCHE` → `Estuche x 12 Unidades`) | Si se vende suelto, cerrado o de las dos formas |
| Llevar el peso del nombre a la presentación | Qué significa una presentación dudosa («¿60 g o 600 g?») |
| Proponer categorías | Qué productos se muestran en la tienda |

Dos preguntas se hacen **siempre**:

1. **«¿Tus precios ya incluyen IGV?»** Finangher maneja los dos casos en la
   configuración del negocio, pero nadie lo deduce por el dueño. Un catálogo
   cargado con el supuesto contrario queda 18 % arriba o abajo en cada línea,
   sin ninguna señal. Si la respuesta no coincide con lo que Finangher tiene
   configurado, detenerse y decirlo.
2. **«¿Se muestran en tu tienda?»**, junto con los precios. Son una sola
   decisión: **un producto visible con precio 0 se ofrece gratis.** Regla:
   **precio 0 ⇒ se carga oculto** y no disponible para vender hasta que el
   dueño ponga el precio. Cargar oculto y mostrar después es fácil; publicar
   de más se paga delante de los clientes.

Cómo preguntar:

- **Buscar antes en los papeles del negocio** (facturas de proveedores,
  catálogos anteriores): resuelven la mayoría de las dudas de peso y
  contenido. La ficha oficial del fabricante sirve para una concentración o un
  contenido; nunca para un precio.
- Las preguntas van **en un solo mensaje, numeradas y con opciones cerradas**:
  «3. "Pollo BB" — ¿lo vendes por unidad, por caja de 100, o de las dos
  formas?».
- Cada respuesta se anota con fecha en la hoja «Decisiones» del archivo. Lo ya
  decidido no se vuelve a preguntar.
- Lo que sigue sin respuesta **no se carga adivinando**: queda en «Pendientes»
  con su motivo.

## Paso 4 · Entregar el archivo organizado

Entregar al dueño el archivo de
[references/archivo-organizado.md](references/archivo-organizado.md) con un
resumen corto:

> Tu lista tenía **120 filas**. Quedan **104 productos** (22 con
> presentaciones), en **8 categorías**. Corregí nombres en 31; no cambié
> ningún precio. **5 pendientes** necesitan tu respuesta (hoja «Pendientes»).
> Los precios están **con IGV incluido**, como me dijiste. ¿Lo revisas y me
> dices si está bien?

(Los números del ejemplo son ilustrativos.)

Con el «sí» del dueño al archivo, elegir el camino: B (por pantalla) o C (lo
carga el equipo de Finangher).

## Paso 5 · Camino B: registrar por pantalla, empezando por 3

Seguir [references/registrar-por-pantalla.md](references/registrar-por-pantalla.md).

1. **Buscar antes de crear.** Si el producto ya está en «Mi catálogo», no se
   crea otro. Si el dueño lo eliminó, se restaura desde **Mi catálogo ›
   Eliminados** en vez de crearlo de nuevo.
2. **Tres de prueba.** Elegir tres productos que representen el catálogo (uno
   simple, uno con variantes y, si hay, uno con composición). Registrarlos y
   pedirle al dueño que los mire en «Mi catálogo»:

   > Registré 3 de prueba: «<A>», «<B>» y «<C>». Míralos en Mi catálogo:
   > nombre, precio, unidad, presentaciones y si se ven en tu tienda. ¿Sigo
   > con los demás así?

3. **Con el «sí», el resto por tandas.** Después de cada tanda, marcar el
   estado de cada fila en el archivo y avisar cuántos van.
4. **Categorías.** Leer las que la tienda ya tiene y usarlas antes de crear
   otra parecida («Cigarrillo» y «Cigarrillos» son la misma). La tienda admite
   hasta 30 categorías, de hasta 40 caracteres cada una.
5. **Composiciones al final:** primero las piezas, después el conjunto.

Un producto que la pantalla no terminó de guardar **no se crea de nuevo**: se
espera, se busca y, si hace falta, se reintenta desde el aviso de la propia
pantalla.

## Paso 6 · Fotos

Las fotos se suben por la pantalla, con la sesión del dueño, una tras otra:
se abre cada producto y se le pone su foto, como lo haría una persona. Así se
subieron decenas de fotos de catálogos reales. Hay dos formas, con el mismo
emparejamiento aprobado y el mismo piloto de 3:

- **Pocas fotos:** Claude las sube con un navegador que pueda adjuntar
  archivos (por ejemplo, su extensión de Chrome).
- **Muchas fotos:** el script
  [`scripts/subir-fotos.mjs`](scripts/subir-fotos.mjs), que corre el dueño en
  su computadora (o Claude Code, con su permiso). Paso previo: el dueño abre
  **Mi catálogo › ⋯ Más acciones › Copiar catálogo** y pega el texto en un
  archivo (o se lo pega a Claude y Claude lo guarda); de ahí salen los nombres
  y los enlaces de los productos. **Ese texto trae costos y precios
  internos:** queda en la computadora del dueño, no se comparte ni se sube a
  ningún lado; borrarlo al terminar es opcional. Luego el script abre Google
  Chrome, el dueño inicia sesión a mano, y el script sube una por una,
  comprueba cada foto y al final pregunta si borra el perfil de Chrome que
  guarda la sesión. Si la pantalla de Finangher cambió, se detiene sin subir
  nada y pide actualizar la skill.

Cómo hacerlo:
[references/registrar-por-pantalla.md § Fotos](references/registrar-por-pantalla.md#fotos).

- **Antes de subir, emparejar.** Una lista de dos columnas, producto y archivo
  de foto (`mapa-fotos.csv`), que el dueño revisa. Una foto en el producto
  equivocado se ve delante de los clientes.
- **Tres de prueba,** el dueño las mira, y después el resto por tandas de tres
  o cuatro.
- **Se comprueba que la foto se ve,** no que apareció el aviso de guardado.
- Un producto reutilizado del catálogo global llega con su foto. **Se
  verifica qué muestra** antes de darla por buena, y no se le sube otra.
- **La foto es del producto, no de la página del catálogo** del proveedor.
- Se sube el archivo original (JPG, PNG o WebP): Finangher lo comprime solo.
- La foto de otra medida sirve si es el mismo producto. No se generan ni se
  retocan fotos que cambien lo que el cliente recibe (un estampado, un color).
- Una variante sin foto propia usa la del producto principal.

## Paso 7 · Cerrar y devolver el archivo de cierre

Comparar los conteos del Paso 1 con lo que quedó: filas de la fuente →
productos → variantes → ya existían → nuevos → pendientes → con categoría.

Entregar una **copia** del archivo del dueño (el original queda intacto) con:

- un resumen de la carga;
- **el estado de cada fila**: cargado, ya existía, pendiente (y por qué),
  no es un producto;
- el nombre, la unidad, el precio y la presentación con que quedó;
- los pendientes resaltados;
- una columna para la foto.

Un mensaje de «guardado» en pantalla no cierra el trabajo: se cierra cuando el
producto se ve en «Mi catálogo» con sus datos.

## Cargar suma: lo que ya está no se vuelve a crear

- La fuente manda para lo que **todavía no existe**. Para lo que ya está
  cargado, manda la app.
- Volver a subir un archivo viejo no actualiza: **deshace** los cambios que el
  dueño hizo después.
- Cambiar precios o nombres de muchos productos ya cargados es otro trabajo:
  se compara producto por producto lo que hay hoy contra lo que se propone
  (valor actual → valor nuevo), el dueño aprueba esa lista y recién se cambia.
  Esta skill prepara esa comparación; no la aplica en bloque.
- **Nunca se borra un catálogo para cargarlo de nuevo.**

## Códigos

Ningún código se inventa. El **código de producto SUNAT** solo se escribe si
Claude lo verificó en el catálogo oficial; si no, queda vacío para verlo con el
contador. El código de barras y el código interno se copian de la fuente. El
detalle está en
[references/archivo-organizado.md](references/archivo-organizado.md#códigos).

## Cuando algo sale mal

| Situación | Qué hacer |
|---|---|
| La foto del cuaderno no se lee en una fila | Marcarla como pendiente y pedir esa fila de nuevo. No completar por parecido |
| Un mismo producto aparece con dos precios | No elegir por orden de aparición. Pendiente, con los dos precios a la vista |
| El precio de compra es mayor que el de venta | Suele ser una compra por caja o por ciento. Preguntar; si el dueño no sabe, cargar como vino y anotarlo |
| La presentación sale más cara que sus unidades sueltas | Preguntar: suele estar desactualizado el precio de la unidad |
| Falta el precio de venta | Cargar oculto y no disponible para vender, o dejarlo pendiente. No inventarlo |
| El producto ya existe con otro nombre | No crear otro. Mostrar los dos y preguntar si es el mismo |
| No hay sesión iniciada | Pedir al dueño que entre a Finangher; no pedirle la clave |
| La pantalla cambió y no coincide con la skill | Leer lo que se ve y detenerse ante la duda; anotarlo en la bitácora |
| Un producto quedó mal cargado | Decirlo con su nombre. Corregirlo o borrarlo lo decide el dueño |

## Bitácora de tropiezos

Igual que en `registrar-venta`: lo que no salió como dice esta skill se anota
en `~/.finangher/bitacora.md`, sin nombres de proveedores ni precios, y solo se
comparte con Finangher si el dueño quiere.

Además, cada carga deja una enseñanza en su lugar: lo que vale para todos, se
propone a esta skill; lo que vale para el giro, a
[references/por-giro.md](references/por-giro.md); lo que es solo de este
negocio, a su ficha `~/.finangher/negocio.md`.

## Lo que esta skill no hace

- **No sube fotos sin revisar el emparejamiento** producto → foto con el
  dueño, ni genera o retoca fotos de producto.
- **No carga cientos o miles de productos por pantalla.** Para eso entrega el
  archivo organizado y lo carga el equipo de Finangher.
- **No inventa precios, pesos, contenidos ni códigos.**
- **No borra ni reemplaza** productos ya cargados, ni cambia precios en bloque.
- **No copia el stock del sistema anterior.** El stock es otro trabajo: sale
  de un conteo del dueño o de sus compras (ver
  [`integrar-compras`](../integrar-compras/)).
- **No publica la tienda** ni decide qué se muestra: lo decide el dueño.
- **No decide temas tributarios.** Pregunta si los precios incluyen IGV y usa
  lo que el negocio tiene configurado.
- No vende: para eso está [`registrar-venta`](../registrar-venta/).

## Por comprobar

- Esta versión todavía no se probó de punta a punta con un negocio nuevo. Las
  reglas salen de cargas reales hechas con el equipo de Finangher; los pasos
  de pantalla, de las pantallas actuales de Finangher.
- El registro por pantalla de una composición con variantes.
- El script `subir-fotos.mjs` se probó contra Finangher corriendo en una
  computadora de prueba, con la ficha de producto actual y con la rediseñada
  (productos sin foto y con foto, un nombre que no existía y el catálogo
  copiado con el botón real); todavía no en finangher.com con el inicio de
  sesión de Google.
- Cuántos productos por tanda rinde el camino B con cada tipo de catálogo.
