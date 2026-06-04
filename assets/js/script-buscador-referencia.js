/*
========================================
DATOS DEMO
========================================
*/

const mockReferencias = [
    {
        id_referencia: "01002372874240001",
        tipo_documento: "C.C.",
        documento: "1002372874",
        nombres: "Juan Pérez",
        correo: "juan.demo@corpamag.gov.co",
        celular: "3001234567",
        numero_vital: "VITAL-2025-001",
        valor: "150000",
        asunto: "Pago de tasa ambiental",
        creador: "Administrador Demo",
        fecha_creacion: "2025-06-01 09:15:00",
        pago_realizado: "No",
        fecha_pago_realizado: "Sin fecha"
    },
    {
        id_referencia: "01002372874240002",
        tipo_documento: "C.C.",
        documento: "1002372874",
        nombres: "Juan Pérez",
        correo: "juan.demo@corpamag.gov.co",
        celular: "3001234567",
        numero_vital: "VITAL-2025-002",
        valor: "250000",
        asunto: "Cobro por licencia",
        creador: "Administrador Demo",
        fecha_creacion: "2025-06-02 10:00:00",
        pago_realizado: "Sí",
        fecha_pago_realizado: "2025-06-03"
    },
    {
        id_referencia: "0900123456240001",
        tipo_documento: "NIT.",
        documento: "900123456",
        nombres: "Empresa Demo S.A.S.",
        correo: "empresa.demo@corpamag.gov.co",
        celular: "3005556677",
        numero_vital: "RAD-2025-001",
        valor: "500000",
        asunto: "Permiso ambiental",
        creador: "Administrador Demo",
        fecha_creacion: "2025-06-01 14:00:00",
        pago_realizado: "No",
        fecha_pago_realizado: "Sin fecha"
    }
];

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("searchForm");
    const searchBtn = document.getElementById("searchBtn");
    const resultTable = document.getElementById("resultTable");
    const resultBody = document.getElementById("resultBody");
    const resultSection = document.getElementById("result");
    const errorSpan = document.getElementById("error-id_referencia");
    const barcodeCanvas = document.getElementById("barcodeCanvas");



    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const id_referencia =
            document.getElementById("id_referencia")
            .value
            .trim();

        if (!id_referencia) {

            errorSpan.textContent =
                "La referencia no puede estar vacía.";

            return;
        }

        errorSpan.textContent = "";

        const resultados =
            mockReferencias.filter(item =>
                item.id_referencia.includes(id_referencia) ||
                item.documento.includes(id_referencia)
            );

        if (resultados.length > 0) {

            if (resultados.length === 1) {

                renderTableSingle(resultados[0]);

            } else {

                renderTableMultiple(resultados);

            }

            resultSection.style.display = "block";

        } else {

            errorSpan.textContent =
                "No se encontró la referencia o documento.";

            resultSection.style.display = "none";

        }

    });

    function formatNumber(number) {
        return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }

    function renderTableSingle(data) {
        resultBody.innerHTML = "";
        const row = `
            <tr>
                <td><a href="#" onclick="generarYDescargarCodigoDeBarras(event, '${data.id_referencia}', '${data.valor}', '${data.documento}')">${data.id_referencia}</a></td>
                <td>${data.tipo_documento}</td>
                <td>${formatNumber(data.documento)}</td>
                <td>${data.nombres}</td>
                <td>${data.correo ? data.correo : 'N/A'}</td>
                <td>${data.celular ? data.celular : 'N/A'}</td>
                <td>${data.numero_vital}</td>
                <td>${formatNumber(data.valor)}</td>
                <td>${data.asunto}</td>
                <td>${data.creador}</td>
                <td>${data.fecha_creacion}</td>
                <td>${data.pago_realizado}</td>
                <td>${data.fecha_pago_realizado}</td>
                ${usuario_tesoreria ? `<td><button class="BtnModal" onclick="abrirModalConfirmacion(event, '${data.id_referencia}')">Cambiar Estado</button></td>` : ''}
            </tr>
        `;
        resultBody.innerHTML = row;
    }

    function renderTableMultiple(resultados) {
        console.log("Usuario tesoreria:", usuario_tesoreria);
        resultBody.innerHTML = "";
        resultados.forEach(function(data) {
            const row = `
                <tr>
                    <td><a href="#" onclick="generarYDescargarCodigoDeBarras(event, '${data.id_referencia}', '${data.valor}', '${data.documento}')">${data.id_referencia}</a></td>
                    <td>${data.tipo_documento}</td>
                    <td>${formatNumber(data.documento)}</td>
                    <td>${data.nombres}</td>
                    <td>${data.correo ? data.correo : 'N/A'}</td>
                    <td>${data.celular ? data.celular : 'N/A'}</td>
                    <td>${data.numero_vital}</td>
                    <td>${formatNumber(data.valor)}</td>
                    <td>${data.asunto}</td>
                    <td>${data.creador}</td>
                    <td>${data.fecha_creacion}</td>
                    <td>${data.pago_realizado}</td>
                    <td>${data.fecha_pago_realizado}</td>
                    ${usuario_tesoreria ? `<td><button class="BtnModal" onclick="abrirModalConfirmacion(event, '${data.id_referencia}')">Cambiar Estado</button></td>` : ''}
                </tr>
            `;
            resultBody.innerHTML += row;
        });
    }

    // Botón para volver a la página principal
    document.getElementById("backButton").addEventListener("click", function() {
        window.location.href = 'index.html';
    });
});


function generarYDescargarCodigoDeBarras(event,referencia, valorPagar, documento) {
    event.preventDefault();
    const barcodeCanvas = document.getElementById("barcodeCanvas");
    const valorSinPuntos = valorPagar.replace(/\./g, ''); // Eliminar puntos del valor
    const documentoSinPuntos = documento.replace(/\./g, ''); // Eliminar puntos del documento

    const codigoBarras = generarCodigoDeBarras(referencia, valorSinPuntos);

    JsBarcode(barcodeCanvas, codigoBarras, {
        format: "CODE128",
        lineColor: "#000000",
        width: 2,
        height: 100,
        displayValue: true
    });

    const link = document.createElement('a');
    link.href = barcodeCanvas.toDataURL("image/png");
    link.download = `codigo-de-barras-${referencia}.png`;
    link.click();
}
document.getElementById("barcodeCanvas").style.display = 'none';
// Función de generación de código de barras (se mantiene igual)
function generarCodigoDeBarras(referencia, valorPagar) {
    let codigo = "(415)0000000024484(8020)";
    codigo += referencia;
    const valorAjustado = String(Math.floor(valorPagar)).padStart(14, '0');
    codigo += "(3900)" + valorAjustado;

    const anioActual = new Date().getFullYear();
    const ultimoDiaDelAnio = new Date(anioActual, 11, 31);
    const ultimoDiaFormato = ultimoDiaDelAnio.toISOString().split('T')[0].replace(/-/g, '');
    codigo += "(96)" + ultimoDiaFormato;

    return codigo;
}
function abrirModalConfirmacion(event, referencia) {
    event.preventDefault();
    const confirmModal = document.getElementById("confirmModal");
    const confirmYes = document.getElementById("confirmYes");
    const confirmNo = document.getElementById("confirmNo");

    confirmModal.classList.add("show");
    confirmYes.onclick = function () {
        cambiarEstadoPago(referencia);
        confirmModal.classList.remove("show");
    };
    confirmNo.onclick = function () {
        confirmModal.classList.remove("show");
    };
}
function cambiarEstadoPago(referencia) {

    const registro =
        mockReferencias.find(
            item => item.id_referencia === referencia
        );

    if (!registro) {

        mostrarModalInfo(
            "No se encontró la referencia."
        );

        return;
    }

    if (registro.pago_realizado === "No") {

        registro.pago_realizado = "Sí";

        registro.fecha_pago_realizado =
            new Date().toLocaleDateString("es-CO");

    } else {

        registro.pago_realizado = "No";

        registro.fecha_pago_realizado =
            "Sin fecha";

    }

    mostrarModalInfo(
        "Estado actualizado correctamente."
    );

    document
        .getElementById("searchForm")
        .dispatchEvent(
            new Event("submit")
        );

}

function mostrarModalInfo(mensaje){

    const modal =
        document.getElementById("infoModal");

    const texto =
        document.getElementById("infoModalMessage");

    texto.textContent = mensaje;

    modal.classList.add("show");
}

document.addEventListener(
    "DOMContentLoaded",
    () => {

        document
            .getElementById(
                "infoModalAcceptBtn"
            )
            .addEventListener(
                "click",
                () => {

                    document
                        .getElementById("infoModal")
                        .classList.remove("show");

                }
            );

    }
);


