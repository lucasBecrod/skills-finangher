# Formatos de notificación y de foto

## Notificación de Yape (celular del dueño)

Pago desde otra cuenta Yape, con código:

```
Confirmación de Pago · Yape! Miguel Cas* te envió un pago por S/ 45. El cód. de seguridad es: 120
```

Pago desde otro banco (sin código):

```
Yape! Miguel Cas* te envió un pago por S/ 131
```

- El nombre viene abreviado y con `*`.
- El código de seguridad tiene 3 dígitos y puede empezar en 0 (`065`): leerlo
  como texto, no como número.
- La hora la pone la app que escucha (al recibir), no Yape. En una exportación
  suele ir al inicio: `[08:01] ...` o en una columna `hora` de un CSV.

## Cómo se escuchan

Apps Android con permiso de «acceso a notificaciones» que guardan el texto de
cada notificación de Yape (proyectos públicos en GitHub, por ejemplo
`BrunoPM2001/yapeListener`, `carlosorbegoso/yapehub`). Funcionan mientras el
celular del dueño esté prendido y con internet.

## Foto de la pantalla del cliente

Pantalla «¡Yapeaste!» del celular del cliente:

- Monto (`S/ 45`).
- Nombre del **negocio** que recibe, no del cliente.
- Fecha y hora.
- Código de seguridad de 3 dígitos.
- Número de operación (no aparece en la notificación del dueño; no sirve para
  cruzar).
