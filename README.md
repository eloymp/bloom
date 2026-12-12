# Bloom

Una isla (notch) y un dock animados para Windows, en una versión que **funciona solo en local**: no se conecta a ningún servidor externo.

## Qué hace

- **Isla** en la parte superior de la pantalla que cambia según lo que estés haciendo:
  - **Música**: carátula, pista, controles y un visualizador que reacciona al audio.
  - **Centro de control**: WiFi, Bluetooth, No molestar, volumen y brillo.
  - **Estado**: batería y dispositivos conectados.
  - **Calendario** con temporizador Pomodoro.
- **Dock** que sustituye a la barra de tareas de Windows: reordenar arrastrando, vistas previas de ventanas y menús contextuales.
- **Avisos de agentes** (Claude Code, Codex, OpenCode) en la isla, a través de un puente que solo escucha en `127.0.0.1`.

Todas las transiciones usan físicas de muelle. El backend en Rust habla directamente con Windows (WASAPI, COM, WMI) y se duerme cuando no hace falta.

> **Aviso:** al arrancar, Bloom **oculta la barra de tareas de Windows** y pone su dock en su lugar. Al cerrarla se restaura la barra nativa.

## Solo local: qué cambia

| Función | En esta versión |
|---|---|
| Actualizaciones automáticas | Desactivadas. No se consulta ningún servidor de versiones. |
| Anuncios remotos | Desactivados. |
| Tiempo y búsqueda de ciudades | Desactivados (dependían de un servicio externo). |
| Ubicación por IP | Eliminada. Tu IP no se envía a nadie. |
| Fuentes de Google | Eliminadas. Se usa Segoe UI (o Inter si la tienes instalada). |
| Política de seguridad (CSP) | Cerrada: la interfaz solo puede comunicarse con la propia app. |

Cada bloqueo está marcado en el código con una constante `LOCAL_ONLY`.

## Compilar y ejecutar

Necesitas [Rust](https://rustup.rs/) y [Bun](https://bun.sh/).

```bash
git clone https://github.com/eloymp/bloom.git
cd bloom
bun install
bun run tauri dev
```

Para generar el instalador:

```bash
bun run tauri build
```

Compilar la primera vez necesita Internet para descargar las dependencias. Después, la app funciona sin conexión.

En Windows sobre ARM instala también las herramientas de compilación C++ ARM64 de Visual Studio y el componente Clang, y añade Clang al `PATH`.

## Licencia

[GPLv3](LICENSE).

---

Basado en Bloom de Sehajveer Singh (GPLv3). Versión modificada por Eloy Manzano.
