const totalClientes = document.getElementById('totalClientes');
const totalServicios = document.getElementById('totalServicios');
const totalAtenciones = document.getElementById('totalAtenciones');
const totalIngresos = document.getElementById('totalIngresos');
const resumenGeneral = document.getElementById('resumenGeneral');
const btnActualizar = document.getElementById('btnActualizar');
const tablaUltimasAtenciones = document.getElementById('tablaUltimasAtenciones');

async function cargarDashboard() {
    const r = await fetch('/api/dashboard');
    const d = await r.json();

    if (!r.ok) {
        throw new Error(d.error);
    }

    totalClientes.textContent = d.totalClientes;
    totalServicios.textContent = d.totalServicios;
    totalAtenciones.textContent = d.totalAtenciones;

    totalIngresos.textContent =
        '$' + Number(d.ingresosHoy).toFixed(2);

    resumenGeneral.textContent =
        `La barbería cuenta actualmente con ${d.totalClientes} clientes activos, ${d.totalServicios} servicios disponibles y ${d.totalAtenciones} atenciones realizadas. Los ingresos de hoy suman $${Number(d.ingresosHoy).toFixed(2)}.`;

    tablaUltimasAtenciones.replaceChildren();

    if (!d.ultimasAtenciones || d.ultimasAtenciones.length === 0) {
        tablaUltimasAtenciones.innerHTML =
            '<tr><td colspan="5">No hay atenciones registradas.</td></tr>';
        return;
    }

    d.ultimasAtenciones.forEach(atencion => {
        const fila = document.createElement('tr');

        const valores = [
            atencion.cliente,
            atencion.servicio,
            '$' + Number(atencion.precio).toFixed(2),
            atencion.fecha,
            atencion.barbero
        ];

        valores.forEach(valor => {
            const celda = document.createElement('td');
            celda.textContent = valor || 'No registrado';
            fila.appendChild(celda);
        });

        tablaUltimasAtenciones.appendChild(fila);
    });
}

cargarDashboard().catch(e => {
    resumenGeneral.textContent =
        'No se pudo cargar el dashboard: ' + e.message;
});

btnActualizar.addEventListener('click', () => {
    cargarDashboard().catch(e => alert(e.message));
});