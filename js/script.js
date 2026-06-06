// Esperar a que el DOM cargue por completo
document.addEventListener("DOMContentLoaded", () => {
    
    // Captura de elementos de la interfaz del DOM
    const selectProducto = document.getElementById("producto");
    const contenedorAvicola = document.getElementById("contenedor-avicola");
    const inputPrecioAnterior = document.getElementById("precio-anterior");
    const inputPrecioActual = document.getElementById("precio-actual");
    const inputCantidad = document.getElementById("cantidad");
    const inputBajasAvicolas = document.getElementById("bajas-avicolas");
    
    const btnCalcular = document.getElementById("btn-calcular");
    const btnLimpiar = document.getElementById("btn-limpiar");
    
    const seccionResultados = document.getElementById("resultados");
    const areaResultado = document.getElementById("area-resultado");

    // Evento dinámico: Mostrar campo avícola si se selecciona Carne de Pollo
    selectProducto.addEventListener("change", () => {
        if (selectProducto.value === "pollo") {
            contenedorAvicola.style.display = "block";
        } else {
            contenedorAvicola.style.display = "none";
            inputBajasAvicolas.value = "0";
        }
    });

    // Evento para realizar los cálculos del simulador
    btnCalcular.addEventListener("click", () => {
        // 1. Validaciones básicas de datos (no vacíos y lógicos)
        if (selectProducto.value === "" || inputPrecioAnterior.value === "" || inputPrecioActual.value === "" || inputCantidad.value === "") {
            alert("Por favor, complete todos los campos obligatorios del formulario.");
            return;
        }

        const precioAnt = parseFloat(inputPrecioAnterior.value);
        const precioAct = parseFloat(inputPrecioActual.value);
        const cantidadSemanas = parseFloat(inputCantidad.value);
        const bajasPorcentaje = parseFloat(inputBajasAvicolas.value);

        if (precioAnt <= 0 || precioAct <= 0 || cantidadSemanas <= 0 || bajasPorcentaje < 0) {
            alert("Los valores numéricos deben ser mayores que cero.");
            return;
        }

        // 2. Aplicación de los Modelos Matemáticos Sugeridos
        const incrementoPrecio = precioAct - precioAnt;
        const porcentajeAumento = ((precioAct - precioAnt) / precioAnt) * 100;
        
        // Asumiendo un análisis mensual estandarizado (4 semanas)
        const gastoSemanalAnterior = precioAnt * cantidadSemanas;
        const gastoSemanalActual = precioAct * cantidadSemanas;
        const gastoMensualAdicional = (gastoSemanalActual - gastoSemanalAnterior) * 4;

        // 3. Renderizado y manipulación dinámica del DOM para mostrar resultados
        seccionResultados.classList.remove("oculto");
        
        let detalleAvicolaHtml = "";
        // Si es el sector avícola, añadimos la lógica de mortandad de ganado/aves
        if (selectProducto.value === "pollo" && bajasPorcentaje > 0) {
            detalleAvicolaHtml = `
                <div class="alerta-critica">
                    <h4>⚠️ Alerta de Impacto en Sector Avícola:</h4>
                    <p>Debido al bloqueo de caminos en La Paz, se registra una estimación del <strong>${bajasPorcentaje}% de mortandad de aves</strong> en granjas debido a la falta de alimento balanceado. Esto explica la reducción de oferta en los mercados paceños y justifica el alza de precios.</p>
                </div>
            `;
        }

        // Construcción de la plantilla de resultados de la canasta familiar
        areaResultado.innerHTML = `
            <h3>Análisis del producto: <span style="color:#e74c3c; text-transform:uppercase;">${selectProducto.value}</span></h3>
            <p><strong>Incremento neto por unidad/kilo:</strong> ${incrementoPrecio.toFixed(2)} Bs.</p>
            <p><strong>Porcentaje inflacionario del producto:</strong> ${porcentajeAumento.toFixed(1)}%</p>
            <p><strong>Gasto semanal anterior:</strong> ${gastoSemanalAnterior.toFixed(2)} Bs.</p>
            <p><strong>Gasto semanal actual en crisis:</strong> ${gastoSemanalActual.toFixed(2)} Bs.</p>
            <hr style="margin: 1rem 0; border: 0; border-top: 1px solid #ccc;">
            <p style="font-size: 1.1rem;"><strong>Impacto mensual estimado en la economía familiar:</strong> 
                La familia paceña está gastando <span style="color:#e74c3c; font-weight:bold;">${gastoMensualAdicional.toFixed(2)} Bs. más al mes</span> solo en este producto debido a la coyuntura de bloqueos.
            </p>
            ${detalleAvicolaHtml}
        `;
        
        // Desplazar la pantalla automáticamente hacia los resultados
        seccionResultados.scrollIntoView({ behavior: 'smooth' });
    });

    // Botón para limpiar los campos del formulario y ocultar los resultados
    btnLimpiar.addEventListener("click", () => {
        document.getElementById("formulario-simulador").reset();
        contenedorAvicola.style.display = "none";
        seccionResultados.classList.add("oculto");
        areaResultado.innerHTML = "";
    });
});