const grupos = ['C', 'D', 'A', 'B']; 
const anio = 2026;
const paisajes = ["Salto Ángel", "Los Roques", "Pico Bolívar", "Mochima", "Médanos", "Gran Sabana", "Margarita", "Colonia Tovar", "Cataratas", "El Ávila", "Puente Lago", "El Cedral"];

// La web carga y construye el calendario en silencio detrás de escena
window.onload = () => {
    construirCalendario();
};

function irA(seccion) {
    const pInicio = document.getElementById('pantalla-inicio');
    const pCalendario = document.getElementById('pantalla-calendario');
    const pAutorizacion = document.getElementById('pantalla-autorizacion');
    const buscador = document.getElementById('zona-buscador');
    const btnInicio = document.getElementById('btn-volver-inicio');

    // Ocultamos todo por defecto
    pInicio.style.display = 'none';
    pCalendario.style.display = 'none';
    pAutorizacion.style.display = 'none';
    buscador.style.display = 'none';
    btnInicio.style.display = 'none';

    if (seccion === 'calendario') {
        pCalendario.style.display = 'block';
        buscador.style.display = 'block'; // Mostrar buscador en calendario
        btnInicio.style.display = 'block'; // Mostrar botón Inicio para poder volver
    } else if (seccion === 'autorizacion') {
        pAutorizacion.style.display = 'block';
        btnInicio.style.display = 'block'; // Mostrar botón Inicio para poder volver
    } else {
        // Estamos en la pantalla principal
        pInicio.style.display = 'block';
        // Aquí NO mostramos el botón Inicio ni el buscador
    }
    window.scrollTo(0, 0);
}

// Función para el buscador
function irAlMesSeleccionado() {
    const mesId = document.getElementById('selector-mes').value;
    const elemento = document.getElementById(`bloque-mes-${mesId}`);
    if (elemento) {
        const y = elemento.getBoundingClientRect().top + window.pageYOffset - 70;
        window.scrollTo({top: y, behavior: 'smooth'});
    }
}

function construirCalendario() {
    const contenedor = document.getElementById('contenedor-meses');
    const selector = document.getElementById('selector-mes');
    const fechaInicio = new Date(anio, 0, 1);
    selector.innerHTML = '<option value="" disabled selected>Mes...</option>';

    paisajes.forEach((paisaje, mes) => {
        let opt = document.createElement('option');
        opt.value = mes;
        opt.text = new Date(anio, mes, 1).toLocaleString('es', {month:'short'}).toUpperCase();
        selector.add(opt);

        let primerDia = new Date(anio, mes, 1).getDay();
        let diasTotales = new Date(anio, mes + 1, 0).getDate();
        let nombreMes = new Date(anio, mes, 1).toLocaleString('es', {month:'long'});

        let html = `
            <div class="card mb-4 shadow-sm border-dark" id="bloque-mes-${mes}" style="background:white; overflow:hidden;">
                <img src="img/${(mes+1).toString().padStart(2,'0')}.jpg" class="img-fluid" style="height:150px; width:100%; object-fit:cover;" onerror="this.src='https://via.placeholder.com/450x150?text=${paisaje}'">
                <div class="card-header bg-dark text-white text-center fw-bold py-1 small">${nombreMes.toUpperCase()} 2026</div>
                <div class="grid-calendario">
                    <div class="celda-cabecera">D</div><div class="celda-cabecera">L</div><div class="celda-cabecera">M</div>
                    <div class="celda-cabecera">M</div><div class="celda-cabecera">J</div><div class="celda-cabecera">V</div>
                    <div class="celda-cabecera">S</div>
        `;

        for (let i = 0; i < primerDia; i++) html += `<div class="celda-dia"></div>`;
        for (let d = 1; d <= diasTotales; d++) {
            let fechaActual = new Date(anio, mes, d);
            let diff = Math.floor((fechaActual - fechaInicio) / 86400000);
            let grupo = grupos[((diff % 4) + 4) % 4];
            let esRojo = (fechaActual.getDay() === 0) ? 'texto-rojo' : '';
            html += `<div class="celda-dia ${esRojo}"><span>${d}</span><small class="vocal-${grupo}">${grupo}</small></div>`;
        }
        html += `</div></div>`;
        contenedor.innerHTML += html;
    });
}