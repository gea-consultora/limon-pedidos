// Textos del menú. Son un borrador: LIMÓN debe revisarlos y aprobarlos.
const AVISO = '<p class="draft">Borrador sujeto a revisión de LIMÓN.</p>';
const PAGINAS = {
"Nosotros": `<p><b>LIMÓN</b> · Frutas y bebidas preparadas.</p><p>Pedidos a domicilio: <a href="https://wa.me/50249870255">4987-0255</a></p>`,
"Política de privacidad": AVISO+`
<h3>Datos que se piden</h3><p>Nombre, teléfono, dirección, forma de pago, notas y, solo si usted lo permite, su ubicación.</p>
<h3>Para qué se usan</h3><p>Para preparar y entregar su pedido.</p>
<h3>Dónde quedan</h3><p>La app no tiene base de datos propia. Su carrito y los datos que guarde en Configuración quedan en su teléfono. Al enviar el pedido, la información va por WhatsApp a LIMÓN, bajo las condiciones de WhatsApp.</p>
<p>El servicio que aloja la página (GitHub) puede registrar datos técnicos, como la dirección IP.</p>
<h3>Sus opciones</h3><p>Puede borrar los datos del teléfono en Configuración, o pedir a LIMÓN que elimine los que recibió.</p>`,
"Política de entrega": AVISO+`<ul>
<li>El costo de envío, la cobertura y el tiempo estimado se confirman por WhatsApp antes de preparar el pedido.</li>
<li>Escriba su dirección completa y un punto de referencia.</li>
<li>Esté pendiente de su teléfono para recibir al repartidor.</li>
<li>Revise su pedido al recibirlo y avise de inmediato si hay un problema.</li></ul>`,
"Política de ventas": AVISO+`<ul>
<li>El pedido queda confirmado cuando LIMÓN responde por WhatsApp.</li>
<li>Precios en quetzales. El envío se cobra aparte.</li>
<li>Pago en efectivo, transferencia o tarjeta (según confirmación).</li>
<li>Los productos dependen de la disponibilidad de fruta de temporada.</li>
<li>Para cambiar o cancelar, escriba antes de que se prepare el pedido.</li>
<li>Si recibe un producto equivocado o en mal estado, avise de inmediato para revisar la reposición o devolución.</li></ul>`
};
