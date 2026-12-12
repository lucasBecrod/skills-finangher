---
name: configurar-sucursales
description: >
  Configurar un negocio con varias sucursales en Finangher: abrir cada sucursal,
  darle su caja y su Yape, una cuenta que varias sucursales comparten, la cuenta
  central a la que las sucursales entregan su efectivo, el stock de cada local y
  los cajeros que solo operan en su sucursal. Usar cuando pidan "abre una
  sucursal", "tengo otra tienda", "quiero que cada local tenga su caja",
  "que el cajero solo vea su tienda", "pasa stock a la otra sucursal", "cómo
  entrego el efectivo del día a la central". Arma cada cambio, lo muestra y solo
  guarda con el «sí» del dueño.
---

> **BORRADOR. Recorrido de punta a punta el 2026-12-12 en el entorno de prueba de Finangher, con un negocio de tres locales y un cajero real. Falta acompañar a un negocio real de principio a fin.**

# /configurar-sucursales — Cada local con su caja, su stock y su equipo

## La necesidad

«Tengo dos o más locales. Quiero saber cuánto vendió y cuánto dinero tiene cada
uno, que cada cajero cobre en la caja de su local y no vea los otros, y que al
final del día el efectivo llegue a la caja central.»

En Finangher esto son cinco piezas que se configuran en este orden:

| # | Pieza | Dónde está |
|---|---|---|
| 1 | **Sucursales**: cada local, con su dirección y su código SUNAT | Configuración › Sucursales |
| 2 | **Cuentas de cada sucursal**: su caja de efectivo y su Yape | Mis cuentas |
| 3 | **Cuentas que cruzan sucursales**: la compartida y la central | Mis cuentas › ⚙ de la cuenta |
| 4 | **Stock de cada sucursal** | Mi catálogo › producto › Mover stock |
| 5 | **Cajeros**, cada uno solo en su sucursal | Equipo |

## Principio rector

**Leer antes de preguntar.** Las sucursales, las cuentas y el equipo que ya
existen se leen en Finangher. Al dueño solo se le pregunta lo que la pantalla no
dice: cuántos locales tiene, quién trabaja en cada uno y cómo entrega el
efectivo.

**Armar sin ejecutar y pedir el «sí».** Cada sucursal, cuenta, invitación o
cambio de permisos se arma, se le muestra al dueño en un mensaje corto y se
guarda solo con su «sí». El «sí» vale para lo que se mostró.

**Nada se borra para ordenar.** Las cuentas que ya tienen saldo no se tocan:
para separar por sucursal se abren cuentas nuevas. Quitarle el control total a
alguien se confirma aparte, nombrando a la persona.

## Qué necesita el agente

- La **sesión de Finangher del dueño** (o de alguien con control total) abierta
  en el navegador. El agente nunca pide ni escribe contraseñas.
- Que el negocio activo sea el correcto: su nombre aparece arriba a la derecha.
- Para el Paso 1: el **código SUNAT de cada local** (4 dígitos, «0001»,
  «0002»…). Está en la ficha RUC del negocio, en «Establecimientos anexos».
  Si el dueño no lo tiene a mano, se pide; no se inventa.
- Para el Paso 5: el **correo con el que cada cajero entra a Finangher**.

**Si el agente no tiene navegador**, este mismo orden sirve para dictarle al
dueño un paso a la vez: «toca…, escribe…, dime qué ves».

## Paso 0 · Ver lo que hay

1. **Configuración › Sucursales** (`/configuracion/sucursales`): la sede
   principal y cada sucursal, con las marcas «Existencias» y «Ventas».
2. **Mis cuentas** (`/cuentas`): cada cuenta con su saldo. Las que no tienen
   sucursal aparecen bajo «Del negocio · sin sucursal».
3. **Equipo** (`/equipo`): cada miembro, su rol y su chip de sucursal («Todo
   el negocio», «Solo Suc. Centro 🔒»).

Contarle al dueño el panorama antes de proponer nada:

> Hoy tienes la sede principal y 2 sucursales (Centro y Norte). Todo tu dinero
> está en cuentas sin sucursal: Caja Principal, BCP y Yape. En tu equipo hay 3
> personas y las 3 ven todo el negocio. Te propongo darle a cada sucursal su
> caja y su Yape, y dejar a cada cajero solo en su local. ¿Seguimos?

## Paso 1 · Abrir cada sucursal

**Configuración › Sucursales › Agregar sucursal** («Puede ser una tienda, un
almacén o un punto de atención»):

| Campo | Qué poner |
|---|---|
| **Nombre de la sucursal** | El nombre con el que el equipo la llama: «Suc. Centro» |
| **Distrito** y dirección | La dirección aparece en las notas de venta y en los comprobantes |
| **Código SUNAT** | Los 4 dígitos del establecimiento en la ficha RUC |
| **Funciones de la sucursal** | «Permitir ventas desde aquí» si ahí se vende; «Gestionar existencias aquí» si ahí se guarda mercadería. Un almacén que no vende lleva solo existencias |
| **Ubicación en el mapa** | Opcional |

Después de guardar, en la fila de la sucursal aparece **«En este local se
cobra y se entrega»**. Al confirmarlo, las boletas y facturas emitidas desde
ese local llevan su código SUNAT. Si se cambia el código, hay que volver a
confirmarlo.

Mensaje al dueño antes de guardar:

> Voy a abrir «Suc. Centro», en Jr. Lima 123 (Tarapoto), código SUNAT 0002,
> que vende y guarda mercadería. ¿La abro?

## Paso 2 · La caja y el Yape de cada sucursal

En **Mis cuentas › Abrir cuenta**:

- **Caja de efectivo** («Dinero en manos de alguien»): una por sucursal, por
  ejemplo «Caja Centro».
- **Cuenta bancaria** («Dinero en un banco»): el Yape o la cuenta de cada
  sucursal, por ejemplo «Yape Centro», mantenida por su banco.

**El formulario de Abrir cuenta no tiene sucursal.** La sucursal se asigna
después: al abrir la cuenta, en su detalle aparece el chip **«Sin sucursal
(solo el dueño)»**; se toca y se elige la sucursal. Finangher responde
«Sucursal de la cuenta guardada».

Una cuenta con sucursal solo la ven y la usan quienes operan en esa sucursal
(y el dueño).

## Paso 3 · La cuenta compartida y la cuenta central

Cada cuenta tiene un engranaje (⚙ «Configurar cuenta») con dos interruptores.
Solo se pueden usar en una cuenta **sin sucursal**, y una misma cuenta no puede
tener los dos:

| Interruptor | Para qué | Ejemplo |
|---|---|---|
| **«Varias sucursales cobran en esta cuenta»** | Una cuenta que cobran todas las sucursales. Cada cobro queda anotado con la sucursal que cobró y cada cajero ve solo **«Tu parte»** | La cuenta BCP del negocio, donde cualquier local recibe transferencias |
| **«Las sucursales pueden transferir desde y hacia esta cuenta»** | La **cuenta central**: los cajeros le entregan su efectivo (o reciben sencillo) con **Transferir**. Su saldo no se muestra en las pantallas de la sucursal | «Caja Central», donde el dueño junta el efectivo del día |

Recomendación: abrir estas dos cuentas nuevas en vez de convertir una que ya
tiene saldo, para no mezclar lo anterior con lo nuevo.

## Paso 4 · El stock de cada sucursal

El stock de un producto vive en la sede donde se cargó. Para repartirlo, en
**Mi catálogo › producto › Mover stock** se elige la cantidad y la sucursal de
destino. Repetir por cada sucursal que vende ese producto.

Ojo: un producto creado con otra sucursal elegida en el chip igual guarda su
stock inicial en la sede principal. Revisar el stock de cada sucursal después
de cargar productos nuevos.

## Paso 5 · Cajeros que solo operan en su sucursal

1. **Equipo › Nuevo usuario › Colaborador**: escribir el correo con el que el
   cajero entra a Finangher.
   - **Solicitar DNI**: encendido, el cajero valida su DNI para aceptar; si se
     apaga, acepta solo con su correo.
   - **Acceso y control total**: apagado para un cajero.
   - **Personalizar accesos**: lo mínimo para vender: **Modificar precios** y
     **Stock de productos**. Agregar **Deudas por cobrar** solo a quien
     también vende a crédito.
   - **Enviar invitación**. Finangher le manda un correo; si el cajero no tiene
     cuenta, debe crearla con ese mismo correo.
2. **Esperar a que acepte.** Una invitación pendiente todavía no admite
   sucursal.
3. Cuando ya figura en **Miembros activos**, tocar su chip de sucursal («Todo el
   negocio»), elegir su sucursal, encender **«Solo opera en esta sucursal»**
   («Vende, cobra y mueve stock solo ahí») y **Guardar**. El chip queda «Solo
   Suc. Centro 🔒».

Si la persona ya era miembro con control total, primero se apaga **«Acceso y
control total»** en su ficha (el control total no admite una sola sucursal) y
luego se fija su sucursal. Antes, confirmarlo con el dueño nombrando a la
persona:

> María hoy tiene control total de todo el negocio. Para dejarla solo en Suc.
> Centro le quito el control total y le dejo precios y stock. ¿Lo hago?

## Cómo verificar que quedó bien

Con la sesión del cajero (o pidiéndole una captura):

- Arriba a la derecha dice **«Suc. Centro»** con candado.
- **Inicio** muestra solo «Caja Centro», «Yape Centro» y, en «Cuentas
  compartidas», la cuenta compartida con **«Tu parte»**.
- **Vender** dice **«Ahora vendes desde Suc. Centro»**. Una venta al contado
  entra a su caja: en la cuenta se lee «Efectivo · Entró a Caja Centro».
- **Transferir** desde su caja a la cuenta central funciona:
  «¡Transferencia Exitosa!».

## Avisos frecuentes

| Lo que se ve | Qué significa |
|---|---|
| «Venta pendiente de envío» unos segundos | Normal: la venta se guardó en el equipo y espera la confirmación. Pasa a «¡Venta Exitosa!». Si se queda así mucho rato, revisar la conexión antes de volver a vender lo mismo |
| En Vender solo aparece «Efectivo» | El Yape de la sucursal existe como cuenta, pero hoy la forma de cobro Yape es **una por negocio**: «Configurar Yape» elige una sola cuenta de destino. Un Yape por sucursal todavía no se puede ofrecer al cobrar |
| Tras «Aceptar y entrar» aparece otro diálogo «Entrar» | Hay que pulsarlo. Si se cierra sin pulsar, el cajero queda en su espacio personal y parece que no tiene acceso |
| «Elige desde qué sucursal vendes» | Quien vende tiene todo el negocio: debe elegir el local antes de cobrar |
| El cajero ve en Transferir cuentas de otras sucursales | Es a propósito: el destino de una transferencia puede ser cualquier cuenta del negocio. El saldo de esas cuentas no se le muestra |
| El carrito de un usuario aparece en la sesión de otro | Pasa al compartir el mismo navegador. Que cada cajero vacíe el carrito antes de cerrar sesión |

## Lo que esta skill no hace

- Mover dinero que ya se registró de una cuenta a otra. Eso se hace con
  **Transferir**, con el monto exacto y el «sí» del dueño.
- Archivar sucursales, cerrar cuentas ni quitar personas del equipo.
- Hacer trámites en SUNAT: si falta un establecimiento en la ficha RUC, el
  dueño lo agrega en SUNAT.

## Por comprobar

- **Yape por sucursal al cobrar.** Hoy la forma de cobro Yape apunta a una
  sola cuenta del negocio. Mientras Finangher no permita una por sucursal, el
  Yape de cada local se registra con **Transferir** o se cobra en la cuenta
  compartida.
- Que **Inicio y Operaciones** del cajero muestren solo los movimientos de su
  sucursal. Hoy un cajero ve los movimientos de todo el negocio; el cambio
  está en camino en Finangher.
- **Vender a crédito:** el permiso «Deudas por cobrar» no impide que un cajero
  fíe; solo decide si ve las deudas. Avisarle al dueño.
- **Abrir cuenta no avisa si el nombre se repite:** revisar la lista antes de
  crear para no tener dos «Caja Centro».
- El flujo completo en el teléfono.
