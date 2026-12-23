# Altobruma

Demo de [Lugar Digital](https://lugardigital.cl): tienda en línea ficticia de ropa y mochilas outdoor. El negocio, los precios y las fichas son inventados, y las imágenes se generaron con IA. Los pedidos y las reparaciones son de ejemplo: no se cobra, no se envía ni se guarda nada fuera del navegador.

## Verla

Es un sitio estático, sin dependencias ni compilación. Sirve la carpeta con cualquier servidor, por ejemplo `python3 -m http.server`, y abre la dirección que indique.

## Dónde está cada cosa

- `index.html`: portada, reparaciones, envíos, carro y pie.
- `app.js`: productos, precios, regiones, navegación, carro y pedido. Para cambiar un producto o un precio, edita `PRODUCTOS`.
- `estilos.css`: colores, letras y tamaños.
- `img/`: fotos. Cada producto tiene una por color, `producto-color.webp`.
- `fuentes/`: Archivo e Instrument Sans, ambas con licencia SIL Open Font License.

La página se puede enlazar por sección: `#mochilas`, `#chaqueta-bruma`, `#reparaciones`, `#envios`, `#pago`.

Lleva `noindex` porque es una demo.
