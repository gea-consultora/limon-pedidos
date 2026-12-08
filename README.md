# LIMÓN · Pedidos a domicilio

App web para pedir a domicilio. El pedido llega por WhatsApp.

## Cambiar precios, productos o número
Edite `menu.js`. Use `p: null` para mostrar "Consultar precio".
Los textos de políticas y "Nosotros" están en `paginas.js`.
Las fotos están en la carpeta `img/`.

## Publicar con GitHub Pages
Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.

## Pendiente de confirmar
- Precio de la sandía preparada y de la bebida azul
- Nombres de los productos y tamaños de esquites
- Costo de envío y zonas de cobertura

## Demostración del panel
`panel.html` usa datos de ejemplo (`demo.js`). `index.html?demo=1` manda el pedido al panel y no a WhatsApp.
No es un sistema real: no tiene usuarios ni base de datos en la nube.
