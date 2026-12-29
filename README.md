# Book Showcase

Una colección editorial interactiva para hojear muestras de cuatro libros: Cozy Autumn, Cozy Spring, Diario de sueños y Dream Journal.

Sitio estático, desarrollado con HTML, CSS y JavaScript. No requiere dependencias en runtime ni realiza peticiones a servicios privados. Funciona con ratón, teclado y gestos táctiles, y ofrece navegación sin animaciones para quienes prefieren movimiento reducido.

- Portadas y contraportadas originales y una selección limitada de páginas interiores.
- Enlaces a las ediciones de Amazon.
- Diseño responsive y orientación vertical/horizontal del visor.

Para probar localmente: ejecuta `python3 -m http.server 8000` en la raíz y abre `http://localhost:8000`.

Los diseños editoriales, portadas e ilustraciones tienen sus derechos reservados. Los recursos de terceros conservan sus licencias originales: StPageFlip (MIT) y Playfair Display (OFL), incluidas en sus carpetas respectivas.

## Código y pruebas

- `reader-model.mjs`: catálogo, selección de edición, contador y navegación manual.
- `visor.js`: integración DOM y animación StPageFlip.
- `tests/reader-model.test.mjs`: comprueba los cuatro catálogos, recursos y límites de navegación.

Ejecuta `node --test` (Node.js 22 o superior).
