# Registrar por pantalla (catálogos chicos)

Para el camino B: Claude registra los productos en **Mi catálogo**, uno por
uno, con la sesión que el dueño inició. Se trabaja desde el archivo organizado
ya aprobado; aquí no se decide nada nuevo.

**Si la pantalla no coincide con lo que dice este archivo, leer lo que se ve y
detenerse ante la duda.** Los nombres de botones pueden cambiar con una
actualización de Finangher.

## Antes de empezar

- El dueño tiene su sesión iniciada. **No se le pide la clave.**
- Comprobar que el negocio activo es el del catálogo (el nombre de la tienda
  en pantalla). Si el dueño tiene varios negocios, preguntar cuál.
- Tener a la vista el archivo organizado y las decisiones: IGV y visibilidad.

## Un producto, paso a paso

1. **Buscar el nombre en Mi catálogo.** Si ya está, no se crea otro: se pasa
   al siguiente y la fila se marca «Ya existía». Después de guardar un
   producto, el buscador puede tardar unos segundos en mostrarlo: **esperar y
   buscar de nuevo antes de pensar que no se guardó.**
2. **Agregar producto.** Finangher muestra primero lo que ya conoce: «De tu
   catálogo», «De tus compras», «Usado por negocios como el tuyo» y los
   resultados de su catálogo global.
   - Si aparece **el mismo producto** (misma marca, medida y empaque), se usa
     ese: llega con su nombre y su foto.
   - Si es solo parecido, no. Se elige **Crear producto desde cero**.
3. **Tipo.** «Producto» para lo que se entrega y lleva stock; «Servicio» para
   el trabajo. El formulario recuerda el último tipo usado: **mirar el tipo
   antes de escribir**. Si quedó en «Servicio», la lista de unidades no ofrece
   kilos.
4. **Nombre.** El campo puede venir ya lleno con lo que se escribió en el
   buscador. **Seleccionar todo y escribir el nombre del archivo**; si se
   escribe encima sin borrar, el nombre queda duplicado.
5. **Precio de venta** de la unidad base.
6. **Unidad.** Abrir el selector y buscar por el nombre completo
   («kilogramo»); una abreviatura como «kg» puede no dar resultados. Al
   elegirla, la etiqueta del precio cambia («Precio de venta x kilogramo»):
   sirve para comprobar que quedó bien.
7. **Variantes**, si el archivo las trae. A la pregunta **«¿Qué cambia entre
   las opciones?»** se responde con lo del archivo: Pack, Caja o Saco (una
   cantidad dentro de un empaque), Talla, Color, Sabor u Otro.
   - En presentaciones se escribe **cuántas unidades base trae** y su precio.
   - En talla, color o sabor se escribe **el nombre de la opción** y su precio.
   - Cada variante se confirma con **Agregar variante** antes de pasar a la
     siguiente. **Comprobar que aparece en la lista** antes de guardar: un
     renglón escrito y no agregado no se guarda.
   - Con presentaciones aparece la casilla **«También vendo la unidad base»**.
     Se deja marcada si el producto también se vende suelto; se desmarca si
     la unidad solo sirve para contar el stock.
8. **Para qué sirve y dónde se ve.** «Disponible para vender» y **«Mostrar en
   mi tienda pública»** según la decisión del dueño. **Con precio 0, las dos
   apagadas.** Un insumo que solo se compra para armar otra cosa lleva
   «Disponible para comprar» y no «Disponible para vender». Un producto nuevo
   puede venir con la tienda marcada: revisar siempre.
9. **Categoría**, la del archivo.
10. **Más detalles › Fiscal**, solo si el archivo trae un código SUNAT
    verificado. El tratamiento de IGV es el del negocio: no se cambia producto
    por producto salvo que el dueño lo haya dicho.
11. **Guardar una sola vez** («Agregar a mi tienda»). La ventana se cierra en
    seguida y el guardado sigue por detrás: el indicador de operaciones del
    catálogo muestra «Guardando…» y luego «Guardado».
12. **Comprobar** que el producto aparece en Mi catálogo con su nombre, su
    precio y sus variantes. Marcar la fila como «Cargado» con la fecha.

## Trampas de la pantalla

| Lo que pasa | Qué hacer |
|---|---|
| Aparece **«¿Salir sin guardar?»** | Elegir **Continuar editando**. Salir descarta todo el producto |
| El indicador muestra un error | Usar **Reintentar** desde ahí. No crear el producto otra vez: el reintento es del mismo producto |
| El producto no aparece al buscarlo | Esperar unos segundos y buscar de nuevo. No recrearlo |
| El nombre quedó duplicado («AguaAgua…») | Se escribió sobre el texto que traía el campo. Corregirlo antes de guardar |
| La lista de unidades no trae kilos | El tipo quedó en «Servicio». Cambiarlo a «Producto» |
| Finangher avisa que el producto ya tiene 20 variantes | Es el tope. Suele ser señal de que hay que separarlo (por color o por modelo) |
| Se pulsó guardar y no pasó nada visible | No pulsar otra vez. Mirar el indicador de operaciones y Mi catálogo |

## Los 3 de prueba

Antes de registrar todo, tres productos que representen el catálogo:

- uno simple;
- uno con variantes (el más enredado que haya: saco y kilo, o tallas);
- uno con composición, si el catálogo tiene conjuntos; si no, otro con
  variantes de otro tipo.

Con los tres guardados, comprobar cada uno en Mi catálogo y, si se muestran en
la tienda, también ahí. Después, el mensaje al dueño:

> Registré 3 de prueba:
>
> | Producto | Unidad | Precio | Presentaciones | En tu tienda |
> |:---|:---|---:|:---|:---|
> | <nombre> | kilo | S/ 3.50 | Saco x 40 kg · S/ 120.00 | Sí |
> | <nombre> | unidad | S/ 25.00 | Talla S, M, L | Sí |
> | <nombre> | unidad | S/ 0.00 (falta precio) | — | No |
>
> Míralos en **Mi catálogo**. ¿Sigo con los <N> que faltan así, o cambio algo?

- **«Sí»** → seguir por tandas.
- **Una corrección** → corregir los tres, corregir el archivo y volver a
  mostrar. La corrección vale para todo lo que falta.
- **«No»** o silencio → no seguir.

## El resto, por tandas

- Tandas cortas, del tamaño que el dueño pueda revisar de una mirada, en el
  orden del archivo.
- Al cerrar cada tanda: marcar el estado de cada fila y avisar al dueño
  cuántos van, cuántos faltan y qué quedó pendiente.
- Si algo falla tres veces igual, detenerse y decirlo. No insistir.

## Composiciones

Se registran al final, cuando todas las piezas ya existen en Mi catálogo.

1. Abrir el producto que se vende armado y entrar a **Composición ›
   Agregar composición**.
2. Agregar cada pieza con la **cantidad que lleva un conjunto**, según la hoja
   «Conjuntos».
3. Si una pieza tiene variantes y la hoja dice cuál, elegir esa. Si no lo
   dice, **no elegir una al azar**: la pantalla permite guardar la composición
   y elegir la variante al vender.
4. Revisar la lista completa antes de guardar.
5. Comprobar: al abrir el producto, la composición muestra las piezas y las
   cantidades de la hoja.

## Fotos

Claude necesita un navegador que pueda **adjuntar un archivo** de la
computadora del dueño (por ejemplo, Claude con su extensión para Chrome, que ya
trae la sesión iniciada). No se pide ni se copia nada de la sesión.

Por cada producto de la lista producto → foto que el dueño aprobó:

1. Abrir el producto en **Mi catálogo**.
2. **Comprobar que es la pantalla correcta:** el botón dice **Cambiar imagen
   de «nombre del producto»**, con el nombre exacto de la lista, y el negocio
   activo es el del dueño. Si no coincide, detenerse: no se sube nada.
3. Adjuntar el archivo en el selector de imagen. No hacer clic en el botón:
   abre la ventana de archivos del sistema, que el agente no maneja.
4. **Esperar a que la foto aparezca en el producto.** El aviso «Imagen
   actualizada» dura segundos y no prueba nada; lo que cuenta es la foto
   visible. Si la pantalla dice «No se pudo actualizar la imagen», detenerse y
   decirlo con el nombre del producto.
5. Marcar el producto como hecho en el archivo y pasar al siguiente.

Al terminar, abrir **Mi catálogo** y revisar que ninguna foto se vea rota.

- Si la foto falla al crear el producto, crear sin foto y agregarla después,
  al editar.
- Un producto tomado del catálogo global ya trae foto: **abrirla y mirar qué
  muestra**. No se le sube otra salvo que el dueño lo pida.
- Si el producto ya tenía foto, la nueva la reemplaza: confirmarlo con el
  dueño antes.
- Mientras la tienda no esté publicada, la foto se ve dentro de la app del
  dueño, no en la tienda.

## Lo que se crea nace privado

Un producto creado desde cero es solo del negocio. En el detalle del producto
hay una opción para **compartirlo en el catálogo global de Finangher**, donde
se comparten solo el nombre y la imagen; el precio, el stock, las variantes y
las ventas siguen privados. **Compartir lo decide el dueño, producto por
producto.** Claude no lo activa por su cuenta.
