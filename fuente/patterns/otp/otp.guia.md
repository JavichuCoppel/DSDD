# OTP

## Definición

El paso de verificar a la persona con un código de un solo uso, que se envía por SMS o por correo. Es un pattern: un PinField con su
título, sus instrucciones, la elección de a dónde se envía, el botón de verificar, el reenvío y el aviso de error. No tiene tokens
propios. Tiene tres pasos: elegir a dónde se envía (si hay más de un contacto), escribir el código y el error. Borrador en `beta`.

## Cuándo usarlo

- Para confirmar un teléfono o un correo, entrar sin contraseña o autorizar una operación sensible.

## Cuándo no usarlo

- Para una contraseña o un NIP que la persona ya conoce: es un TextField de tipo password o un PinField suelto.

## Anatomía

De arriba abajo: el título, las instrucciones, la elección del contacto (RadioGroup, solo si hay más de uno), el PinField, el aviso de
error si lo hay, el botón de verificar y el enlace de reenviar. La tabla de composición sale del JSON.

## Accesibilidad

- Las instrucciones dicen a dónde se envió el código y cuántas cifras tiene, y el PinField las lleva como descripción.
- `autocomplete="one-time-code"` (y su equivalente en Android e iOS) deja que el sistema proponga el código del SMS.
- Que el código no es correcto lo dice el error del PinField, y el código escrito no se borra. El Alert, si hace falta, dice lo que el
  campo no dice (los intentos que quedan o que caducó), y no repite el error.
- El reenvío dice cuánto falta mientras no se puede pulsar, y lo anuncia al quedar disponible.

## Decisiones

- 17/11/2026 · **Pattern sobre el PinField** (responsable del DSDD, 15/11/2026; CDS-T29): el campo ya cubre el código; el flujo es composición.
- 17/11/2026 · **Con botón de verificar.** Enviar al escribir la última cifra sorprende a quien quiere revisar el código y a quien usa
  lector de pantalla.
