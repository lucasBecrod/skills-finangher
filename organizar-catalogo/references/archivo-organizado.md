# El archivo de catálogo organizado

Es lo que Claude entrega al terminar de ordenar. Sirve para tres cosas: que el
dueño revise su catálogo antes de cargarlo, que quien lo cargue (Claude por
pantalla o el equipo de Finangher) no tenga que decidir nada, y que al final
se pueda decir qué pasó con cada fila de la lista original.

Formato: una hoja de cálculo (Excel; CSV si no se puede). **El original del
dueño no se modifica**: este es un archivo nuevo.

## Hojas

| Hoja | Contenido |
|---|---|
| **Catálogo** | Una fila por producto principal y una fila por cada variante adicional |
| **Conjuntos** | Solo si hay composiciones: qué lleva cada conjunto |
| **Decisiones** | Lo que el dueño respondió, con fecha |
| **Pendientes** | Lo que no se pudo organizar sin su respuesta, con el motivo |

## Hoja «Catálogo»

Se usan las palabras **«Producto principal»** y **«Variante»**. Las columnas,
en este orden:

| Columna | Qué lleva |
|---|---|
| **N°** | La posición en la lista del dueño. Las variantes adicionales llevan el número de su producto con decimal: `58`, `58.1`, `58.2` |
| **Fila** | «Producto principal» o «Variante» |
| **Nombre** | El nombre con que se va a vender (reglas abajo). En una variante, vacío |
| **Unidad** | La unidad base: unidad, kilo, litro, par, juego, paquete, bolsa, ciento, metro cúbico, varilla… Siempre una que Finangher ya tiene; no se inventan unidades |
| **Precio de venta** | El precio de la unidad base. No se rellena con un número inventado |
| **¿Se vende suelto?** | Sí / No. Solo cuando hay presentaciones: si la unidad base también se vende |
| **Qué cambia** | Si tiene variantes: Saco, Caja, Pack, Talla, Color, Sabor u otro |
| **Variante** | El nombre de la opción: «Saco x 40 kg», «Talla M», «Caja x 12» |
| **Contenido** | En presentaciones: cuántas unidades base trae (40, 12, 100). En talla, color o sabor, vacío |
| **Precio de la variante** | El precio de esa presentación u opción |
| **Precio de compra** | Opcional. En la fila de lo que de verdad se compra (el saco, la caja) |
| **Categoría** | Una por producto principal; las variantes la heredan |
| **Se muestra en tienda** | Sí / No. Con precio 0, siempre No |
| **Código interno** | Opcional. El código del negocio |
| **Código de barras** | Opcional. El de la unidad en el producto principal; el de la caja, en su variante |
| **Código SUNAT** | Solo si se verificó en el catálogo oficial. Si no, vacío |
| **Foto** | Nombre del archivo de la foto, si el dueño la tiene |
| **Nombre original** | El texto exacto de la fila de la fuente. No se corrige nunca |
| **Notas** | Qué se corrigió, qué dijo el dueño (con fecha), dudas y contradicciones |
| **Estado** | Por cargar · Cargado <fecha> · Ya existía · Pendiente · No es un producto |

Reglas de la hoja:

- **Cada variante en su fila.** Un producto con tres sacos ocupa una fila de
  producto principal (con su primera presentación) y dos filas de variante.
- **Una sola forma de variante por producto.** O presentaciones (saco, caja,
  pack) u opciones (talla, color, sabor). No se mezclan en el mismo producto.
- **Ningún nombre de producto principal se repite.**
- **Filas = productos principales + variantes adicionales.** Ese conteo se
  escribe en el resumen y se compara con la fuente.
- **Las dudas van en Notas, nunca en el nombre.** «¿60 g o 600 g?» no es parte
  de un nombre.

## Reglas de nombre

**Fidelidad antes que brevedad.** Se ordena lo que el vendedor escribió; no se
le quita información para que quede corto.

1. **Se corrige:** mayúscula inicial y el resto en escritura normal, tildes
   (Maíz, Cerámica), espacios dobles, errores claros de tipeo. Si el dueño
   prefiere todo en MAYÚSCULAS, se respeta en nombres y variantes.
2. **Se conserva:** marcas, siglas y modelos tal como son (una marca con su
   artículo, NF, II); el material, la medida, la concentración, el acabado y
   el contenido de un juego; el orden de las palabras del vendedor.
3. **La marca del proveedor** que venía como prefijo pasa al final, con guion
   normal: «Alimento Inicio - Marca». Nunca guion largo ni símbolos que no se
   puedan teclear al buscar en la caja.
4. **El peso o la cantidad del bloque sale del nombre** cuando el producto se
   vende suelto: va a la variante. «Pollo BB» con variante «Caja x 100», no
   «Caja de Pollo BB».
5. **El tamaño se queda en el nombre** cuando distingue productos: un envase
   cerrado con su precio (250 ml / 1 L), la capacidad de un accesorio, la
   medida de una pieza que existe en una sola.
6. **Unidades escritas parejo:** `x 20 Ml` → `20ml`, `15 Gr` → `15g`. El
   negocio puede pedir otro formato (por ejemplo `50X70CM`); manda su pedido.
7. **Un nombre vacío, puntos suspensivos o una etiqueta sin identidad no es un
   producto.** Se aparta con su motivo; no se le inventa nombre.

## Nombres repetidos: el aviso que ordena

Después de limpiar, los nombres que quedan iguales dicen cómo organizar:

| Lo que se ve | Qué es | Qué se hace |
|---|---|---|
| Repetidos que se venden por kilo (9 kg, 18 kg del mismo alimento) | Un producto con varias presentaciones | **Unir:** un producto principal y sus variantes |
| Repetidos por unidad, donde el precio por kilo cambia según el tamaño | Productos cerrados distintos | **Separar:** el tamaño vuelve al nombre |
| El «kilo» es el tamaño del objeto (comedero de 6 kg) | Productos distintos | El tamaño vuelve al nombre |
| Una bolsa cerrada y sacos que se fraccionan | Mixto | Unir solo los que se venden por kilo; confirmar con el dueño |
| Mismo nombre, precio distinto, sin otra pista | No se sabe | Pendiente. No se elige un precio por orden de aparición |

## Precios

- **De la fuente, exactos.** No se redondean ni se recalculan márgenes.
- **Dos precios en una fila:** se confirma cuál es del bloque y cuál de la
  unidad suelta antes de usarlos.
- **Precio de compra:** opcional, y solo en la unidad en que de verdad se
  compra. No se divide el saco para sacar un costo por kilo. El flete y la
  estiba no son precio de compra.
- **Precio 0** significa «falta el precio», nunca «gratis»: ese producto va
  con «Se muestra en tienda: No» y no disponible para vender.
- **Con o sin IGV:** una sola respuesta del dueño para toda la lista, anotada
  arriba del resumen. Si hay productos con otro tratamiento, él dice cuáles.

## Códigos

- **Código de producto SUNAT** (8 dígitos). Para la mayoría de productos es
  opcional. Para los bienes en que SUNAT lo exige, el comprobante sale
  rechazado sin un código válido: ese dato tiene que estar antes de facturar,
  no antes de cargar. Claude **solo escribe un código que verificó en el
  catálogo oficial** de SUNAT (`cpe.sunat.gob.pe`, «Código de producto»): un
  código de 8 dígitos bien formado puede no existir. Si no hay certeza, queda
  vacío y se revisa con el contador. Qué bienes están obligados lo dice SUNAT;
  ante la duda, también lo ve el contador. En Finangher el código se escribe
  dentro del producto, en **Más detalles › Fiscal**.
- **Dos productos que parecen uno** (maíz para animales y maíz para consumo de
  personas) son dos productos, cada uno con su código.
- **Código de barras:** tal como se escanea. La caja tiene el suyo; no hereda
  el de la unidad. Palabras, ceros o números inventados por un sistema
  anterior no son códigos de barras: van a Notas.
- **Código interno** del negocio: corto, solo letras y números.

## Categorías

- Una por cada producto que se vende, también los que ya estaban en la app.
- Dicen **qué es**, no la marca: «Agua», «Herramientas manuales».
- Hasta **30** en la tienda y hasta **40 caracteres** cada una. Si la fuente
  trae más, se unen las de pocos productos con su vecina natural.
- Se usan primero las que la tienda ya tiene. No se crean dos casi iguales.
- Los productos ocultos también llevan categoría: le sirve al vendedor para
  encontrarlos.

## Hoja «Conjuntos»

Una fila por cada pieza de cada conjunto:

| Columna | Qué lleva |
|---|---|
| **Conjunto** | Nombre del producto que se vende armado (está también en «Catálogo») |
| **Pieza** | Nombre del producto que lo compone (está también en «Catálogo») |
| **Variante de la pieza** | Solo si el conjunto usa una opción fija: «Rojo», «Talla M». Vacío = se elige al vender |
| **Cantidad** | Cuánto lleva **un** conjunto |
| **Unidad** | En qué se mide esa cantidad (unidad, hoja, metro) |
| **De dónde sale** | Página o fila de la fuente, con el texto original |
| **Estado** | Ya existe · Nueva · Dudosa · Se elige al vender |

Si la fuente no dice una cantidad, queda vacía y va a «Pendientes». No se pone
cero ni un número «típico».

## Hoja «Decisiones»

| N° | Fecha | Pregunta | Respuesta del dueño | A qué filas aplica |
|---|---|---|---|---|

Siempre incluye, como primeras filas: **precios con o sin IGV** y **qué se
muestra en la tienda**.

## Cómo se ve para revisarlo

- Primero las columnas que el dueño mira: nombre, variante, unidad, precio,
  categoría. Lo demás, a la derecha.
- Producto principal con un fondo suave; variantes en blanco. Sin negritas en
  los datos.
- Filas de alto normal y la columna del nombre ancha, para leerlo en el
  celular. Sin columnas fijas que estorben al deslizar.
- Los pendientes, resaltados.

## El archivo de cierre

Al terminar la carga se entrega una **copia de la lista original** del dueño,
con sus mismas hojas y filas, más:

- **Resumen:** filas de la fuente, productos, variantes, ya existían, nuevos,
  pendientes, sin categoría (debe ser 0, o estar listados con su motivo).
- **Estado por fila** y, al lado, el nombre, la unidad, el precio y la
  variante con que quedó en Finangher.
- **Pendientes resaltados**, cada uno con lo que falta para cerrarlo.
- **Columna de foto** para que el dueño anote o adjunte la que corresponde.

Dos filas repetidas del original que quedaron como un solo producto no son
faltantes: se marcan «Ya existía» o «Repetida de la fila N».
