# Cómo enviar cada pieza con OpenClaw

Probado con OpenClaw 2026.7 y el canal de WhatsApp. Otros conectores tienen
otra sintaxis: lo que importa son las reglas de [SKILL.md](../SKILL.md).

## Configuración del agente

- `tts.auto: "tagged"`: el agente solo manda voz cuando escribe el bloque de
  voz. Con `"always"` convierte todo a audio y manda además el texto, es
  decir, repite lo mismo.
- El grupo se admite en la lista blanca (`channels.whatsapp.groups`) con
  `requireMention: true`. Así el agente **solo se invoca** al nombrarlo, al
  mencionarlo, dentro de un audio transcrito o al citar un mensaje suyo. Con
  `false` cada mensaje lo invoca: muestra «escribiendo…», reacciona y relee
  toda la conversación aunque decida callar.
- Los patrones de nombre van en `agents.list[].groupChat.mentionPatterns`, por
  ejemplo `\bn[oó]do+\b`.
- `channels.whatsapp.historyLimit` fija cuántos mensajes no dirigidos recibe como
  contexto al invocarlo (50 por defecto). Límites (según el código de 2026.7.1): guarda
  solo texto y transcripciones, **no las imágenes**, y los guarda en memoria: se
  pierden si se reinicia el servicio.
- Los audios se transcriben con una regla en `tools.media.audio.scope` que
  admita **`channel: whatsapp`**. No basta `chatType: group`: para buscar el
  nombre dentro del audio, el conector transcribe sin indicar el tipo de chat
  (comprobado en 2026.7.1), la regla no coincide y el audio que dice «nodo» no
  invoca a nadie.
- Las skills de Finangher no necesitan herramientas de archivos ni de comandos.
  Un agente que atiende a un negocio debe arrancar con
  `tools.exec: { security: "deny", ask: "off" }`.

## Cómo se escribe cada pieza

**Voz.** Todo lo que se dice va dentro del bloque. Lo de adentro **solo se
escucha, no se manda como texto**:

```text
[[tts:text]]Claro. El anticipo es un comprobante real que se emite ahora y se descuenta en la factura final. Así tu cliente paga una parte antes de que salga el pedido.[[/tts:text]]
```

**Texto corto.** Una o dos oraciones fuera del bloque:

```text
Listo, la guía quedó emitida.
```

**Evidencia.** Una línea aparte que empiece con `MEDIA:`, sin adornos:

```text
Te dejo la guía emitida.
MEDIA:/ruta/al/archivo.pdf
```

**Texto + voz** (cada uno dice algo distinto):

```text
La factura de anticipo es de S/ 900, con el pedido de Lima a provincia.
[[tts:text]]Ya quedó el anticipo. Cuando el cliente reciba el pedido, emitimos la factura final y se descuenta lo adelantado.[[/tts:text]]
```

## Trampas conocidas

- **Un modelo pequeño puede ignorar el bloque de voz** si solo se lo describe.
  Hace falta dar ejemplos exactos como los de arriba y la regla «si piden un
  audio, voz siempre».
- **Un historial largo pesa más que una regla nueva.** El modelo tiende a imitar
  sus respuestas anteriores; tras cambiar la forma de responder conviene
  empezar una sesión nueva del grupo.
- No uses herramientas de voz por separado (`tts`) junto con el bloque: se
  duplicaría el audio.
