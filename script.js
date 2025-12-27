const grupos = ['C', 'D', 'A', 'B']; 
const anio = 2026;
const paisajes = ["Salto Ángel", "Los Roques", "Pico Bolívar", "Mochima", "Médanos", "Gran Sabana", "Margarita", "Colonia Tovar", "Cataratas", "El Ávila", "Puente Lago", "El Cedral"];

function irA(seccion) {
    const pInicio = document.getElementById('pantalla-inicio');
    const pCalendario = document.getElementById('pantalla-calendario');
    const buscador = document.getElementById('zona-buscador');

    if (seccion === 'calendario') {
        pInicio.style.display = 'none';
        pCalendario.style.display = 'block';
        buscador.style.display = 'block'; // Muestra el buscador en el navbar
        if (document.getElementById('contenedor-meses').innerHTML === "") {
            construirCalendario();
        }
    } else {
        pInicio.style.display = 'block';
        pCalendario.style.display = 'none';
        buscador.style.display = 'none'; // Esconde el buscador
    }
}

function irAlMesSeleccionado() {
    const mesId = document.getElementById('selector-mes').value;
    const elemento = document.getElementById(`bloque-mes-${mesId}`);
    if (elemento) {
        const yOffset = -70; // Espacio para que no lo tape el navbar
        const y = elemento.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({top: y, behavior: 'smooth'});
    }
}

function construirCalendario() {
    const contenedor = document.getElementById('contenedor-meses');
    const selector = document.getElementById('selector-mes');
    const fechaInicio = new Date(anio, 0, 1);

    selector.innerHTML = '<option value="" disabled selected>Mes...</option>';

    paisajes.forEach((paisaje, mes) => {
        // Llenar Buscador del Navbar
        let opt = document.createElement('option');
        opt.value = mes;
        opt.text = new Date(anio, mes, 1).toLocaleString('es', {month:'short'}).toUpperCase();
        selector.add(opt);

        let primerDia = new Date(anio, mes, 1).getDay();
        let diasTotales = new Date(anio, mes + 1, 0).getDate();
        let nombreMes = new Date(anio, mes, 1).toLocaleString('es', {month:'long'});

        let html = `
            <div class="card mb-4 shadow-sm border-dark" id="bloque-mes-${mes}" style="background:white; overflow:hidden;">
                <img src="img/${(mes+1).toString().padStart(2,'0')}.jpg" class="img-paisaje" onerror="this.src='https://via.placeholder.com/450x150?text=${paisaje}'">
                
                <div class="card-header bg-dark text-white text-center fw-bold py-1 small">
                    ${nombreMes.toUpperCase()} 2026 - ${paisaje}
                </div>
                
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

            html += `
                <div class="celda-dia ${esRojo}">
                    <span>${d}</span>
                    <small class="vocal-${grupo}">${grupo}</small>
                </div>`;
        }
        html += `</div><div class="p-2 small"><b>NOTAS:</b><div class="linea-nota"></div><div class="linea-nota"></div></div></div>`;
        contenedor.innerHTML += html;
    });
}