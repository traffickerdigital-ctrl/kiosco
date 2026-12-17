# Kiosco Secretaría Académica — Centro INCA

Sitio web para pantalla táctil, instalable como aplicación (PWA) y funciona sin internet.

## Archivos
- `index.html` – la aplicación (diseño y lógica).
- `data.js` – **todo el contenido**: preguntas, respuestas, costos, contactos y enlaces. Edite aquí.
- `qr.js` – códigos QR de los enlaces (si cambia un enlace, hay que regenerarlo).
- `lib/fuse.basic.min.js` – [Fuse.js](https://github.com/krisk/Fuse) (Apache 2.0): búsqueda que tolera errores de ortografía.
- `.github/workflows/deploy.yml` – publica solo en GitHub Pages.
- `config.js` – URL de Google Sheets para las calificaciones.
- `google-apps-script.gs` – código para pegar en Google Apps Script.
- `sw.js` – modo sin conexión. **Suba `VERSION`** (kiosco-v2, v3…) cada vez que cambie algo.
- `manifest.webmanifest` e `icons/` – instalación como app.
- `img/` – logo de Centro INCA (azul, blanco) y águila del fondo.

## Publicar en GitHub Pages (gratis, con HTTPS)
1. Cree un repositorio en GitHub (por ejemplo `kiosco-secretaria`) y suba **todo** el contenido de esta carpeta, incluida la carpeta oculta `.github`, a la rama `main`.
2. En el repositorio: **Settings → Pages → Source: GitHub Actions**.
3. Cada vez que suba un cambio (por ejemplo en `data.js`), GitHub publica el sitio en 1 o 2 minutos en
   `https://SU-USUARIO.github.io/kiosco-secretaria/`. La versión del modo sin conexión se actualiza sola.
4. Puede editar `data.js` directamente en la web de GitHub (icono del lápiz) sin instalar nada.

## Otro hosting
Suba la carpeta completa a cualquier hosting con **HTTPS** (Netlify, GitHub Pages, Vercel o el servidor del instituto).
La PWA y el modo sin conexión requieren HTTPS (o `localhost` para pruebas: `python3 -m http.server`).

## Instalar en la pantalla táctil
1. Abra el sitio en Chrome o Edge.
2. Toque **Instalar app** (barra inferior) o el icono de instalar en la barra de direcciones.
3. La app abre en pantalla completa. Para un kiosco cerrado en Windows: *Configuración → Cuentas → Acceso asignado*;
   en Android: fijar pantalla; o abrir Chrome con `--kiosk https://su-dominio/`.

## Comportamiento en pantallas grandes (≥ 900 px)
- Teclado en pantalla con Ñ para el buscador.
- Tras 75 s sin uso aparece "¿Sigues ahí?" y a los 10 s vuelve al inicio.
- Los enlaces se muestran como **código QR** para abrirlos en el celular del estudiante.

## Calificaciones
- Cada respuesta pregunta **"¿Te sirvió esta respuesta?" (Sí / No)**.
- El botón amarillo **"Califica nuestro servicio"** pide una calificación de 1 a 5 con caritas sobre la atención de Secretaría Académica.
- **Ver resultados:** mantenga presionado el **logo durante 3 segundos** (o abra `.../#resultados`).
  Muestra el promedio, la distribución de caritas, las respuestas que más fallan y permite **descargar Excel (CSV)**.

### Guardar las calificaciones de todas las pantallas en Google Sheets (recomendado)
Sin esto, cada pantalla guarda sus calificaciones solo en sí misma.
1. Cree una hoja de cálculo en Google Sheets.
2. Extensiones → **Apps Script** → pegue todo el archivo `google-apps-script.gs` → Guardar.
3. **Implementar → Nueva implementación → Aplicación web** · Ejecutar como: *Yo* · Acceso: *Cualquier usuario* → Implementar → autorizar.
4. Copie la URL que termina en `/exec` y péguela en `config.js`:
   `const CALIFICACIONES_URL = 'https://script.google.com/macros/s/.../exec';`
5. Suba `config.js` a GitHub. Desde ese momento cada voto llega a la hoja (si no hay internet, se guarda y se envía después).
