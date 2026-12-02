---
name: cuadrar-yapes
description: >
  Cuadrar los Yapes del día: cruzar las notificaciones de Yape que llegaron al
  celular del dueño con las fotos (capturas de la pantalla del cliente) que los
  trabajadores mandan al grupo de WhatsApp del negocio. Usar cuando pidan
  "cuadra los Yapes", "revisa si llegaron todos los Yapes", "¿este Yape llegó?",
  "¿falta alguna foto?", "cierra la caja de Yape". Cruza por monto, hora y
  código de seguridad; avisa qué Yape llegó sin foto, qué foto no tiene Yape y
  qué está en duda. Cuando un Yape cuadra, propone la boleta y la emite con
  registrar-venta, solo con el «sí» del dueño. No se conecta a Yape ni pide
  contraseñas.
---

# /cuadrar-yapes — Que cada Yape tenga su foto y cada foto su Yape

Nace del experimento del 2026-11-30: con un día simulado de 10 Yapes y otro de
40, Claude encontró las dos trampas (un Yape sin foto y una foto cuyo Yape
nunca llegó) en las dos corridas.

## Antes de empezar: Finangher con facturación activa

Para que la boleta salga, el negocio necesita estar en Finangher con la
**facturación electrónica activada**. Si todavía no lo está, decírselo al dueño
antes de cuadrar:

> «Para emitir las boletas, tu negocio tiene que estar en Finangher con la
> facturación electrónica activada y pasar por la reunión de activación.
> Escríbenos desde finangher.com/precios y te guiamos paso a paso. También
> puedes activarla por tu cuenta con la skill activar-facturacion, pero te
> recomendamos la reunión.»

Sin facturación activa, la skill igual cuadra los Yapes; solo no propone boletas.

## ¿Y si no quieres hacerlo tú? El agente Nodo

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

## Principio rector

**La notificación del celular del dueño es la prueba de que la plata llegó. La
foto solo prueba que alguien la mostró.** Una foto sin notificación es una venta
sin cobrar hasta que se demuestre lo contrario.

**Nunca inventar un cruce.** Si dos Yapes se parecen y no se puede saber cuál es
cuál, se pregunta. Es mejor un «dudoso» que un «cuadra» falso.

## Entradas

| Fuente | Qué es | Formas en que llega |
|---|---|---|
| **Notificaciones** | Lo que llegó al celular del dueño | Lista que exporta la app que escucha las notificaciones (texto o CSV, una por línea, con hora), o capturas de la bandeja de notificaciones del dueño |
| **Fotos** | Captura o foto de la pantalla del cliente que el trabajador mandó al grupo | Imágenes del grupo de WhatsApp, con la hora en que se enviaron |

Formatos de notificación que se conocen (detalle en
[references/formatos.md](references/formatos.md)):

- Desde Yape: `Confirmación de Pago · Yape! NOMBRE te envió un pago por S/ X. El cód. de seguridad es: NNN`
- Desde otro banco (sin código): `Yape! NOMBRE te envió un pago por S/ X`

La foto del cliente muestra «¡Yapeaste!», el monto, el **nombre del negocio**
(no el del cliente), fecha y hora, y un código de seguridad de 3 dígitos.
Por eso **el nombre no sirve para cruzar**: en la foto sale el negocio.

Si falta una de las dos fuentes, pedirla en un solo mensaje y no cuadrar a
medias.

## Paso 1 · Leer todo

1. Notificaciones: sacar de cada una hora, monto, código (o «sin código») y
   nombre abreviado.
2. Fotos: de cada una, archivo, monto, hora que muestra la pantalla y código.
   Si una foto no se lee (borrosa, cortada), anotarla como **ilegible**: no
   adivinar dígitos.
3. Ignorar fotos que no son de un Yape (otra app, otro día). Si la foto es de
   otro día, avisarlo aparte.

## Paso 2 · Cruzar

Regla de cruce, en este orden:

| Caso | Condición | Resultado |
|---|---|---|
| Con código | Monto exacto **y** código igual **y** hora dentro de ±5 minutos | **Cuadra** |
| Sin código (otro banco) | Monto exacto **y** hora dentro de ±5 minutos, y es el único candidato | **Cuadra (sin código)** |
| Monto y código iguales, hora fuera de tolerancia | — | **Dudoso**: puede ser reloj distinto o foto tardía |
| Monto igual, código distinto | — | **Dudoso**: no es el mismo pago salvo que el dueño diga lo contrario |
| Dos o más candidatos posibles | Mismo monto y horas cercanas, sin código que los separe | **Dudoso**: preguntar |
| Notificación sin ninguna foto | — | **Yape sin foto** |
| Foto sin ninguna notificación | — | **Foto sin Yape** |

Cada notificación y cada foto se usan una sola vez. El monto es exacto: S/ 12
no cuadra con S/ 12.50.

## Paso 3 · Resumen

Molde fijo, corto, para el dueño:

```
Yapes de hoy: <N> notificaciones, <M> fotos.
✅ Cuadran: <k> (de ellos <j> sin código)
⚠️ Yape sin foto: <hora> · S/ <monto> · <nombre abreviado>
⚠️ Foto sin Yape: <archivo> · <hora> · S/ <monto> · cód. <NNN>
❓ Dudosos: <archivo/hora · por qué>
```

Si no hay nada en una línea, se omite. **Foto sin Yape** va primero en
gravedad: hay que revisar antes de entregar más mercadería a ese cliente.

## Paso 4 · Proponer la boleta

Por cada Yape que cuadra y no tiene comprobante, ofrecer:

> ¿Le emito la boleta de S/ 45 (Yape 08:01)? Dime qué se vendió.

La emisión **no se hace aquí**: se sigue la skill
[`registrar-venta`](../registrar-venta/), con su mensaje de confirmación en
texto, y se emite **solo con el «sí»** del dueño. El medio de pago es Yape y el
monto debe coincidir con el total. Si el dueño no dice qué se vendió, no se
emite nada.

## Privacidad

- En el grupo del negocio se puede usar el nombre abreviado que trae la
  notificación (`Raul Esp*`). Fuera del grupo (reportes, la bitácora, otro
  chat) **no se repiten nombres completos** ni códigos de seguridad.
- No guardar las fotos ni la lista fuera de la carpeta que dio el dueño.

## Límites

- La app que escucha las notificaciones **depende de que el celular del dueño
  esté prendido y con internet**. Si el celular estuvo apagado, faltarán
  notificaciones: un hueco largo sin ninguna es señal de eso, y se avisa en vez
  de marcar todo como «foto sin Yape».
- Esta skill **no se conecta a Yape**, no entra a la app del banco y **no pide
  contraseñas** ni la clave de Yape.
- Probada con datos simulados (fotos más limpias que las reales), un cruce por
  día. Con fotos reales, más borrosas, esperar más dudosos.

## Ejemplo (datos ficticios)

Notificaciones:

```
[10:02] Confirmación de Pago · Yape! Ana Lop* te envió un pago por S/ 30. El cód. de seguridad es: 417
[10:40] Yape! Jose Qui* te envió un pago por S/ 22
[11:15] Confirmación de Pago · Yape! Rosa Mez* te envió un pago por S/ 8. El cód. de seguridad es: 053
```

Fotos del grupo: `IMG-1` (S/ 30, 10:02, cód. 417), `IMG-2` (S/ 22, 10:41),
`IMG-3` (S/ 15, 11:50, cód. 288).

Respuesta:

```
Yapes de hoy: 3 notificaciones, 3 fotos.
✅ Cuadran: 2 (de ellos 1 sin código)
⚠️ Yape sin foto: 11:15 · S/ 8 · Rosa Mez*
⚠️ Foto sin Yape: IMG-3 · 11:50 · S/ 15 · cód. 288
```

> ¿Le emito la boleta de S/ 30 (Yape 10:02) y la de S/ 22 (Yape 10:40)? Dime qué se vendió en cada una.

## Lo que esta skill no hace

- Emitir comprobantes: eso es `registrar-venta`.
- Instalar ni configurar la app que escucha las notificaciones.
- Revisar Plin, transferencias o efectivo.
