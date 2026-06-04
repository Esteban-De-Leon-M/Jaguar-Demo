document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("barcodeForm");
    const submitBtn = document.getElementById("submitBtn");
    const checkDocumentBtn = document.getElementById("checkDocumentBtn");
    const downloadBtn = document.getElementById("downloadBtn");
    const barcodeCanvas = document.getElementById("barcodeCanvas");
    const paymentReference = document.getElementById("paymentReference");
    const referenceText = document.getElementById("referenceText"); // Texto de la referencia
    let firstCheckDone = false; // Bandera para comprobar si la cédula ya ha sido verificada
    const documentoInput = document.getElementById("documento");
    const celularInput = document.getElementById("celular");
    const valorPagarInput = document.getElementById("valor-pagar");
    const numeroVitalInput = document.getElementById("numero-vital");
    var referencia;

    /*
    ========================================
    MODAL INFORMATIVO
    ========================================
    */

    const infoModal =
        document.getElementById("infoModal");

    const infoModalMessage =
        document.getElementById("infoModalMessage");

    const infoModalAcceptBtn =
        document.getElementById("infoModalAcceptBtn");

    function showInfoModal(message) {

        infoModalMessage.textContent = message;

        infoModal.classList.add("show");

        document.body.style.overflow = "hidden";
    }

    function closeInfoModal() {

        infoModal.classList.remove("show");

        document.body.style.overflow = "";
    }

    infoModalAcceptBtn.addEventListener(
        "click",
        closeInfoModal
    );

    /*
    ========================================
    DATOS DEMO
    ========================================
    */

    const mockUsers = [
        {
            tipoDocumento: "C.C.",
            documento: "12345678",
            nombres: "Juan Pérez",
            correo: "juan.demo@corpamag.gov.co",
            celular: "3001234567"
        },
        {
            tipoDocumento: "C.E.",
            documento: "987654321",
            nombres: "María Rodríguez",
            correo: "maria.demo@corpamag.gov.co",
            celular: "3009876543"
        },
        {
            tipoDocumento: "NIT.",
            documento: "900123456",
            nombres: "Empresa Demo S.A.S.",
            correo: "empresa.demo@corpamag.gov.co",
            celular: "3005556677"
        }
    ];

    const demoReferences = {};

    

    // Formatear el documento, celular y valor a pagar con puntos cada tres dígitos
     // Limitar el número de dígitos permitidos en los campos de documento y valor a pagar
     documentoInput.addEventListener("input", function (event) {
        // Remover cualquier cosa que no sea dígito y asegurarse de que no haya más de 10 dígitos
        this.value = formatNumber(this.value).substring(0, 13);
    });
    
    valorPagarInput.addEventListener("input", function (event) {
        // Remover cualquier cosa que no sea dígito y asegurarse de que no haya más de 14 dígitos
        this.value = formatNumber(this.value).substring(0, 18);
    });

    // Permitir solo números en los campos de documento, celular y valor a pagar
    documentoInput.addEventListener("keypress", function (event) {
        if (!isNumberKey(event)) event.preventDefault();
    });
    celularInput.addEventListener("keypress", function (event) {
        if (!isNumberKey(event)) event.preventDefault();
    });
    valorPagarInput.addEventListener("keypress", function (event) {
        if (!isNumberKey(event)) event.preventDefault();
    });
    numeroVitalInput.addEventListener("keypress", function (event){
        if (!isNumberKey(event)) event.preventDefault();
    });

    // Función para permitir solo números
    function isNumberKey(event) {
        const charCode = event.which ? event.which : event.keyCode;
        // Verificar si el código del carácter es un número (0-9) o tecla especial
        return charCode >= 48 && charCode <= 57 || charCode === 8;
    }

    // Función para formatear el número con puntos cada tres dígitos
    function formatNumber(value) {
        // Remover cualquier cosa que no sea dígito
        value = value.replace(/\D/g, '');
        // Agregar puntos cada tres dígitos
        return value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    }
    
    /*
    ========================================
    GENERAR REFERENCIA DEMO
    ========================================
    */

    function generateReference(documento) {

        const documentoAjustado =
            documento.padStart(10, "0");

        const anio =
            new Date()
            .getFullYear()
            .toString()
            .slice(-2);

        if (!demoReferences[documento]) {

            demoReferences[documento] = 1;

        } else {

            demoReferences[documento]++;

        }

        const consecutivo =
            String(
                demoReferences[documento]
            ).padStart(4, "0");

        return `0${documentoAjustado}${anio}${consecutivo}`;

    }

    // Campos a deshabilitar inicialmente
    const fieldsToDisable = [
        "nombres",
        "correo",
        "celular",
        "numero-vital",
        "valor-pagar",
        "asunto"
    ];

    // Campos a validar con sus mensajes de error
    const fieldsToValidate = [
        { field: "tipo-documento", message: "El tipo de documento es obligatorio.", validator: isSelectValid },
        { field: "documento", message: "El documento es obligatorio.", validator: isNotEmpty },
        { field: "nombres", message: "El nombre es obligatorio.", validator: isNotEmpty },
        { field: "numero-vital", message: "El número de VITAL o el número de radicado es obligatorio.", validator: isNotEmpty},
        { field: "valor-pagar", message: "El valor a pagar es obligatorio.", validator: isNotEmpty },
        { field: "asunto", message: "EL asunto debe ser el mismo del oficio de cobro.", validator: isNotEmpty }
    ];

    // Función para validar el formulario
    form.addEventListener("input", validateForm);

    function validateForm() {
        let isValid = true;

        fieldsToValidate.forEach(({ field, message, validator }) => {
            const input = document.getElementById(field);
            const errorMsg = document.getElementById(`error-${field}`);

            if (validator(input.value)) {
                errorMsg.textContent = "";
            } else {
                errorMsg.textContent = message;
                errorMsg.style.color = "#ff0000";
                errorMsg.style.marginTop = "5%";
                isValid = false;
            }
        });

        submitBtn.disabled = !isValid;
        return isValid;
    }

    // Deshabilitar los campos al cargar la página
    function disableFields() {
        fieldsToDisable.forEach(field => {
            const element = document.getElementById(field);
            element.disabled = true;
            element.classList.add('disabled-field'); // Añadir la clase para cambiar el cursor
        });
        submitBtn.disabled = true; // Deshabilitar el botón de generar
    }

    disableFields(); // Deshabilitar los campos al cargar

    // Función para habilitar los campos
    function enableFields() {
        fieldsToDisable.forEach(field => {
            const element = document.getElementById(field);
            element.disabled = false;
            element.classList.remove('disabled-field'); // Remover la clase para restaurar el cursor
        });
        submitBtn.disabled = false; // Habilitar el botón de generar
    }

    // Lógica del botón "Comprobar"
        checkDocumentBtn.addEventListener("click", function () {

            const tipoDocumento =
                document.getElementById("tipo-documento").value;

            let documento =
                documentoInput.value.replace(/\./g, '');

            if (
                !isSelectValid(tipoDocumento) ||
                !isNotEmpty(documento)
            ) {

                showInfoModal(
                    "Por favor, ingrese el tipo de documento y el documento."
                );

                return;

            }

            const user = mockUsers.find(item =>
                item.tipoDocumento === tipoDocumento &&
                item.documento === documento
            );

            if (user) {

                document.getElementById("nombres").value =
                    user.nombres;

                document.getElementById("correo").value =
                    user.correo || "";

                document.getElementById("celular").value =
                    user.celular || "";

                document.getElementById("numero-vital").value = "";
                document.getElementById("valor-pagar").value = "";
                document.getElementById("asunto").value = "";

                downloadBtn.style.display = "none";
                barcodeCanvas.style.display = "none";
                paymentReference.style.display = "none";

                enableFields();

                firstCheckDone = true;

                validateForm();

            } else {
                showInfoModal(
                    "Documento no encontrado. Complete la información manualmente."
                );

                enableFields();

                document.getElementById("nombres").value = "";
                document.getElementById("correo").value = "";
                document.getElementById("celular").value = "";
                document.getElementById("numero-vital").value = "";
                document.getElementById("valor-pagar").value = "";
                document.getElementById("asunto").value = "";

                downloadBtn.style.display = "none";
                barcodeCanvas.style.display = "none";
                paymentReference.style.display = "none";

                firstCheckDone = true;

                validateForm();

            }

        });

    // Función para bloquear el formulario si se cambia el tipo o número de documento
    function lockFormOnDocumentChange() {
        if (firstCheckDone) { // Solo bloquear si ya se ha verificado la cédula
            disableFields(); // Deshabilitar los campos
            showInfoModal("Ha cambiado el documento. Por favor, vuelva a comprobar el documento.");
            firstCheckDone = false;
        }
    }
    // Detectar cambios en el tipo o número de documento
    document.getElementById("tipo-documento").addEventListener("change", lockFormOnDocumentChange);
    document.getElementById("documento").addEventListener("input", lockFormOnDocumentChange);
    
    // Validar el formulario antes de enviar
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!validateForm()) return;
    
        const documentoSinPuntos = documentoInput.value.replace(/\./g, ''); // Eliminar los puntos del documento
        const valorPagar = valorPagarInput.value.replace(/\./g, ''); // Eliminar los puntos del valor a pagar
        const referenciaCompleta = generateReference(documentoSinPuntos);
        referencia = referenciaCompleta.substring(1);
        const codigoBarras = generarCodigoDeBarras(referencia,valorPagar);
        const codigoConParentesis = generarTextoConParentesis(referencia,valorPagar);
        JsBarcode(barcodeCanvas,codigoBarras,{
            format: "CODE128C",
            ean128: true,
            lineColor: "#000000",
            width: 1.3,
            height: 70,
            displayValue: true,
            text: codigoConParentesis,
            fontSize: 15,
            font: "Arial",
            textAlign: "center",
            textPosition: "bottom",
            fontOptions: "bold"
            }
        );

        barcodeCanvas.style.maxWidth = "100%";
        barcodeCanvas.style.width = "600px";
        barcodeCanvas.style.height = "auto";

        barcodeCanvas.style.display = "block";
        downloadBtn.style.display = "block";
        paymentReference.style.display = "block";

        referenceText.textContent =
            referenciaCompleta;
    });

    // Función para generar el código de barras completo en el frontend
    function generarCodigoDeBarras(referencia, valorPagar) {
        // Usar "\xCF" para incluir el carácter FNC1 al inicio y entre los campos
        let codigo = "\xCF4150000000024484\xCF8020"; // Parte fija con FNC1 para indicar separación
        codigo += referencia; // Agregar la referencia generada desde PHP, la cual debe ser solo numérica
    
        // Formatear el valor a pagar para que tenga 14 dígitos
        const valorAjustado = String(Math.floor(valorPagar)).padStart(14, '0');
        codigo += "\xCF3900" + valorAjustado; // Agregar valor a pagar con separador FNC1
    
        // Agregar la fecha del último día del año en formato AAAAMMDD
        const anioActual = new Date().getFullYear();
        const ultimoDiaDelAnio = new Date(anioActual, 11, 31);
        const ultimoDiaFormato = ultimoDiaDelAnio.toISOString().split('T')[0].replace(/-/g, ''); // AAAAMMDD
        codigo += "\xCF96" + ultimoDiaFormato; // Agregar fecha con separador FNC1
    
        return codigo;
    }
    
  // Función para mostrar el texto con paréntesis (formato GS1-128)
    function generarTextoConParentesis(referencia, valorPagar) {
        let codigo = "(415)0000000024484(8020)0"; // Parte fija del código de barras con paréntesis
        codigo += referencia; // Agregar la referencia con paréntesis

        // Ajustar el valor a pagar a 14 dígitos
        const valorAjustado = String(Math.floor(valorPagar)).padStart(14, '0');
        codigo += "(3900)" + valorAjustado;

        // Agregar la fecha del último día del año en formato AAAAMMDD
        const anioActual = new Date().getFullYear();
        const ultimoDiaDelAnio = new Date(anioActual, 11, 31);
        const ultimoDiaFormato = ultimoDiaDelAnio.toISOString().split('T')[0].replace(/-/g, '');
        codigo += "(96)" + ultimoDiaFormato;

        return codigo; // Retorna el texto formateado
    }

    function isNotEmpty(value) {
        return value.trim() !== "";
    }

    function isSelectValid(value) {
        return value !== "0";
    }

    validateForm();

    // Función para descargar el código de barras
    downloadBtn.addEventListener("click", function () {
        const tempCanvas = document.createElement('canvas');
        const scale = 1;  

        // Ajustar el tamaño del canvas temporal
        tempCanvas.width = barcodeCanvas.width * scale;
        tempCanvas.height = barcodeCanvas.height * scale;

        // Copiar el contenido del canvas original al temporal escalado
        const ctx = tempCanvas.getContext('2d');
        ctx.scale(scale, scale);
        ctx.drawImage(barcodeCanvas, 0, 0);

        // Crear el enlace para descargar el canvas temporal
        const link = document.createElement('a');
        link.href = tempCanvas.toDataURL("image/png");
        link.download = `codigo-de-barras-${referencia}.png`;
        link.click();
        
        validateForm();
    });

    // Botón de regreso
    document.getElementById("backButton").addEventListener("click", function () {
        window.location.href = "index.html";
    });
});
