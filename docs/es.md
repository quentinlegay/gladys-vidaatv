# Hisense VIDAA TV

Controla un televisor Hisense con **VIDAA OS** desde Gladys: encendido,
volumen, teclas del mando, fuentes (HDMI...) y aplicaciones (Netflix,
YouTube...). Gladys se comunica con el televisor por tu red local, igual que la
app móvil de VIDAA («VIDAA» / «RemoteNOW»): no hace falta ninguna cuenta en la
nube.

## Antes de empezar

- El televisor y Gladys deben estar en la misma red local.
- Asigna al televisor una **dirección IP fija** (una reserva DHCP en tu
  router): la integración lo alcanza por esa dirección.
- Anota la **dirección MAC** del televisor: en el televisor, _Ajustes > Red >
  Información de red_ (o _Acerca de_). Toma la dirección de la interfaz que usa
  el televisor (Wi-Fi o Ethernet). Identifica el televisor en Gladys y sirve
  para encenderlo.
- Para encender el televisor desde Gladys, activa la espera de red: _Ajustes >
  Red > Wake on LAN_ / _Wake on Wireless LAN_ (el nombre depende del modelo), o
  _Ajustes > Sistema > Energía > Inicio rápido_.

## Configuración

| Campo                                  | Qué introducir                                                                                   |
| -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Dirección IP del televisor**         | p. ej. `192.168.1.50`                                                                            |
| **Dirección MAC del televisor**        | p. ej. `aa:bb:cc:dd:ee:ff` (cualquier formato: `-`, `:` o ninguno)                               |
| **Nombre del televisor**               | El nombre del dispositivo en Gladys                                                              |
| **Método de autenticación**            | Deja _Automático_: la integración prueba todos los métodos que usan los firmwares VIDAA          |
| **Certificado de cliente / clave**     | Solo para los televisores que los exigen, ver [más abajo](#certificado-de-cliente)               |
| **Dirección de broadcast Wake-on-LAN** | Solo si el televisor no se enciende: la dirección de broadcast de tu red, p. ej. `192.168.1.255` |

Guarda la configuración.

## Emparejamiento

Como la app móvil, Gladys debe ser autorizada una vez por el televisor:

1. Enciende el televisor.
2. En la pantalla de configuración de la integración, haz clic en **Iniciar el
   emparejamiento**. Aparece un PIN (4 dígitos) en el televisor.
3. En menos de un minuto, haz clic en **Confirmar el emparejamiento**, escribe
   el PIN y valida.
4. El mensaje «¡Emparejado!» lo confirma. **Probar la conexión** indica en
   cualquier momento si el televisor acepta los comandos de Gladys.

La integración guarda el emparejamiento: sobrevive a los reinicios. **Olvidar el
emparejamiento** lo borra (útil tras cambiar de televisor o restablecerlo de
fábrica).

## Añadir el televisor a Gladys

Ve a la pestaña **Descubrimiento** de la integración y añade el televisor.
Ofrece:

| Función                                                 | Efecto                                                       |
| ------------------------------------------------------- | ------------------------------------------------------------ |
| Power                                                   | Enciende (Wake-on-LAN o tecla) y apaga el televisor          |
| Volume                                                  | Ajusta el volumen (0-100), sigue los cambios hechos en el TV |
| Volume up/down, Mute                                    | Teclas del mando                                             |
| Channel up/down                                         | Teclas del mando                                             |
| Up, Down, Left, Right, OK, Back, Exit, Menu, Home, Info | Teclas de navegación                                         |
| Play, Pause, Stop, Rewind, Fast forward                 | Teclas de reproducción                                       |
| Source                                                  | Cambia de entrada (la lista viene del televisor)             |
| Application                                             | Abre una aplicación (la lista viene del televisor)           |

El estado se actualiza cada 30 segundos, e inmediatamente cuando el televisor
señala un cambio (encendido, volumen, fuente).

## Escenas y paneles

### Disparadores

Hay dos disparadores en el editor de escenas:

- **Televisor encendido o apagado**: se activa en cada encendido o apagado,
  desde Gladys, el mando o el propio televisor. Filtra por el nuevo estado
  (_Encendido_ / _Apagado_); la escena recibe `state` (`on` u `off`) y
  `tv_name`.
- **Fuente del televisor cambiada**: se activa cuando el televisor cambia de
  entrada. Filtra por el nombre de la fuente (p. ej. `HDMI1`); la escena recibe
  `source` y `tv_name`.

Un disparador se activa una vez por cambio, nunca para el primer estado leído
tras un arranque.

### Acciones

- **Pulsar una tecla del mando**: cualquier tecla, opcionalmente varias veces
  (p. ej. «Bajar volumen» × 5);
- **Abrir una aplicación del televisor**: por su nombre, p. ej. `Netflix`,
  `YouTube`, `Prime Video`.

Las funciones del dispositivo (encendido, volumen, fuente...) también se pueden
usar con la acción estándar «Controlar un dispositivo».

### Widget del panel

El widget **Mando del televisor** muestra el estado del televisor (encendido,
volumen, fuente) y ofrece cuatro botones: encendido, volumen -, volumen + e
inicio. Nunca despierta el televisor por sí mismo: muestra el último estado
conocido.

## Certificado de cliente

Los firmwares VIDAA recientes solo aceptan la conexión segura de un cliente que
presente el certificado de la app móvil oficial (TLS mutuo). Este certificado
**no** se distribuye con la integración. Si **Probar la conexión** indica que el
televisor ha rechazado la conexión segura:

1. Obtén el certificado de cliente y su clave privada de la app VIDAA: la
   comunidad documenta cómo extraerlos de la app
   ([pyvidaa — obtaining the client certificate](https://github.com/warrenrees/myhisense-tv#readme),
   [protocol analysis](https://github.com/warrenrees/myhisense-tv/blob/main/VIDAA_PROTOCOL_ANALYSIS.md)).
2. Pega el certificado (`-----BEGIN CERTIFICATE-----...`) en **Certificado de
   cliente** y la clave (`-----BEGIN PRIVATE KEY-----...`) en **Clave privada
   del cliente**. Los saltos de línea perdidos al pegar se restauran
   automáticamente, y también se acepta un archivo codificado en base64.
3. Guarda y vuelve a emparejar.

## Solución de problemas

- **«El televisor no responde»**: el televisor está apagado sin espera de red, o
  su dirección IP ha cambiado. Comprueba la dirección y activa la espera de red
  (ver arriba).
- **«El televisor ha rechazado todos los métodos de inicio de sesión»**: fuerza
  otro método de autenticación o añade el certificado de cliente.
- **Conectado pero «ignora los comandos»**: realiza el emparejamiento.
- **El televisor no se enciende**: activa Wake on LAN en el televisor, comprueba
  la dirección MAC (Wi-Fi y Ethernet tienen direcciones distintas) y define la
  dirección de broadcast de tu red. Algunos modelos solo despiertan desde una
  espera corta.
- **El PIN no aparece**: puede que el televisor haya alcanzado su máximo de
  dispositivos emparejados: elimina los antiguos en sus ajustes y reintenta.

Para los registros de la integración, abre la página de la integración en Gladys
(Supervisión).

## Créditos

El protocolo VIDAA ha sido documentado por la comunidad, en particular los
proyectos [pyvidaa](https://github.com/warrenrees/myhisense-tv) y
[hisensetv](https://github.com/newAM/hisensetv).
