const TASA_IGV = 0.18;
const LIMITE_DESCUENTO = 200;
const PORCENTAJE_DESCUENTO = 0.10;

const btnCalcular = document.getElementById('btnCalcular');
const divError = document.getElementById('mensajeError');
const divResultado = document.getElementById('resultadoPantalla');

function validarDatos(cliente, producto, cantidad, precio) {
    if (cliente === '' || producto === '') {
        throw new Error('El nombre del cliente y el producto son obligatorios.');
    }

    if (isNaN(cantidad) || isNaN(precio)) {
        throw new Error('La cantidad y el precio deben ser valores numéricos.');
    }

    if (cantidad <= 0 || precio <= 0) {
        throw new Error('La cantidad y el precio unitario deben ser mayores a cero.');
    }
}

function calcularMontos(cantidad, precio) {
    const subtotal = cantidad * precio;
    const igv = subtotal * TASA_IGV;
    const totalConIgv = subtotal + igv;

    let descuento = 0;
    if (totalConIgv > LIMITE_DESCUENTO) {
        descuento = totalConIgv * PORCENTAJE_DESCUENTO;
    }

    const totalFinal = totalConIgv - descuento;

    return {
        subtotal: Number(subtotal.toFixed(2)),
        igv: Number(igv.toFixed(2)),
        totalSinDescuento: Number(totalConIgv.toFixed(2)),
        descuento: Number(descuento.toFixed(2)),
        totalPagar: Number(totalFinal.toFixed(2))
    };
}

function mostrarResultados(pedido) {
    divError.style.display = 'none';
    divResultado.style.display = 'block';

    let textoDescuento = `S/ ${pedido.calculos.descuento.toFixed(2)}`;
    if (pedido.calculos.descuento > 0) {
        textoDescuento += ' (10% aplicado por superar S/ 200)';
    } else {
        textoDescuento += ' (No aplica)';
    }

    divResultado.innerHTML = `
        <h3>Resumen del Pedido</h3>
        <p><strong>Cliente:</strong> ${pedido.cliente}</p>
        <p><strong>Producto:</strong> ${pedido.producto}</p>
        <p><strong>Cantidad:</strong> ${pedido.cantidad}</p>
        <p><strong>Precio Unitario:</strong> S/ ${pedido.precioUnitario.toFixed(2)}</p>
        <hr>
        <p><strong>Subtotal:</strong> S/ ${pedido.calculos.subtotal.toFixed(2)}</p>
        <p><strong>IGV (18%):</strong> S/ ${pedido.calculos.igv.toFixed(2)}</p>
        <p><strong>Total parcial:</strong> S/ ${pedido.calculos.totalSinDescuento.toFixed(2)}</p>
        <p><strong>Descuento:</strong> ${textoDescuento}</p>
        <p class="total-final">Total a Pagar: S/ ${pedido.calculos.totalPagar.toFixed(2)}</p>
    `;

    console.log('Pedido generado (JSON):');
    console.log(JSON.stringify(pedido, null, 2));
}

function procesarPedido() {
    try {
        const cliente = document.getElementById('cliente').value.trim();
        const producto = document.getElementById('producto').value.trim();
        const cantidad = parseFloat(document.getElementById('cantidad').value);
        const precio = parseFloat(document.getElementById('precio').value);

        validarDatos(cliente, producto, cantidad, precio);

        const calculos = calcularMontos(cantidad, precio);

        const objetoPedido = {
            fecha: new Date().toISOString(),
            cliente: cliente,
            producto: producto,
            cantidad: cantidad,
            precioUnitario: precio,
            calculos: calculos
        };

        mostrarResultados(objetoPedido);

    } catch (error) {
        divResultado.style.display = 'none';
        divError.style.display = 'block';
        divError.textContent = `Error: ${error.message}`;
        console.error('Error al procesar el pedido:', error.message);
    }
}

btnCalcular.addEventListener('click', procesarPedido);