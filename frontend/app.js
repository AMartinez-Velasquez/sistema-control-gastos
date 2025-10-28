const API_URL = 'http://localhost:3001';

// Función para obtener nombre del mes
function getNombreMes(numeroMes) {
    const meses = [
        '', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    return meses[parseInt(numeroMes)] || '';
}

// Navegación
function showSection(sectionName) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(sectionName).classList.remove('hidden');
    
    if (sectionName === 'dashboard') {
        cargarReporte();
        cargarDeudasActivas();
    } else if (sectionName === 'gastos') {
        cargarGastos();
        cargarCategoriasSelect();
    } else if (sectionName === 'categorias') {
        cargarCategorias();
    } else if (sectionName === 'deudas') {
        cargarDeudas();
    }
}

// API calls
async function apiCall(endpoint, method = 'GET', data = null) {
    try {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json',
            },
        };
        
        if (data) {
            options.body = JSON.stringify(data);
        }
        
        const response = await fetch(`${API_URL}${endpoint}`, options);
        return await response.json();
    } catch (error) {
        console.error('Error en API:', error);
        alert('Error de conexión con el servidor');
        return null;
    }
}

async function generarReporte() {
    const mes = document.getElementById('filtroMes').value;
    const año = document.getElementById('filtroAño').value;
    
    const params = new URLSearchParams();
    if (mes) params.append('mes', mes);
    if (año) params.append('año', año);
    
    const reporte = await apiCall(`/gastos/reporte?${params}`);
    const gastos = await apiCall(`/gastos?${params}`);
    const deudas = await apiCall('/deudas-fijas');
    
    if (reporte && gastos && deudas) {
        const deudasActivas = deudas.filter(d => d.activa);
        const totalDeudas = deudasActivas.reduce((sum, deuda) => sum + parseFloat(deuda.monto), 0);
        
        const fechaReporte = new Date().toLocaleDateString('es-PE');
        const periodo = mes && año ? `${getNombreMes(mes)} ${año}` : 'Todos los períodos';
        
        let reporteHTML = `
            <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px;">
                <div style="text-align: center; margin-bottom: 30px;">
                    <h1 style="color: #2563eb; margin-bottom: 10px;">REPORTE DE GASTOS</h1>
                    <p style="color: #666; margin: 5px 0;">Fecha de generación: ${fechaReporte}</p>
                    <p style="color: #666; margin: 5px 0;">Período: ${periodo}</p>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 30px;">
                    <div style="background: #fee2e2; padding: 20px; border-radius: 8px; text-align: center;">
                        <h3 style="color: #dc2626; margin: 0 0 10px 0;">Total Gastos</h3>
                        <p style="font-size: 24px; font-weight: bold; color: #dc2626; margin: 0;">S/. ${reporte.totalGastos}</p>
                    </div>
                    <div style="background: #dbeafe; padding: 20px; border-radius: 8px; text-align: center;">
                        <h3 style="color: #2563eb; margin: 0 0 10px 0;">Cantidad de Gastos</h3>
                        <p style="font-size: 24px; font-weight: bold; color: #2563eb; margin: 0;">${reporte.cantidadGastos}</p>
                    </div>
                    <div style="background: #fef3c7; padding: 20px; border-radius: 8px; text-align: center;">
                        <h3 style="color: #d97706; margin: 0 0 10px 0;">Total Deudas Fijas</h3>
                        <p style="font-size: 24px; font-weight: bold; color: #d97706; margin: 0;">S/. ${totalDeudas.toFixed(2)}</p>
                    </div>
                </div>
                
                <div style="margin-bottom: 30px;">
                    <h2 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Gastos por Categoría</h2>
                    <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
                        <thead>
                            <tr style="background: #f9fafb;">
                                <th style="border: 1px solid #e5e7eb; padding: 12px; text-align: left;">Categoría</th>
                                <th style="border: 1px solid #e5e7eb; padding: 12px; text-align: right;">Monto</th>
                                <th style="border: 1px solid #e5e7eb; padding: 12px; text-align: right;">Porcentaje</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        for (const [categoria, monto] of Object.entries(reporte.gastosPorCategoria)) {
            const porcentaje = ((monto / reporte.totalGastos) * 100).toFixed(1);
            reporteHTML += `
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 12px;">${categoria}</td>
                                <td style="border: 1px solid #e5e7eb; padding: 12px; text-align: right; font-weight: bold;">S/. ${monto}</td>
                                <td style="border: 1px solid #e5e7eb; padding: 12px; text-align: right;">${porcentaje}%</td>
                            </tr>
            `;
        }
        
        reporteHTML += `
                        </tbody>
                    </table>
                </div>
                
                <div style="margin-bottom: 30px;">
                    <h2 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Detalle de Gastos</h2>
                    <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
                        <thead>
                            <tr style="background: #f9fafb;">
                                <th style="border: 1px solid #e5e7eb; padding: 12px; text-align: left;">Fecha</th>
                                <th style="border: 1px solid #e5e7eb; padding: 12px; text-align: left;">Descripción</th>
                                <th style="border: 1px solid #e5e7eb; padding: 12px; text-align: left;">Categoría</th>
                                <th style="border: 1px solid #e5e7eb; padding: 12px; text-align: right;">Monto</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        gastos.forEach(gasto => {
            reporteHTML += `
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 12px;">${new Date(gasto.fecha).toLocaleDateString('es-PE')}</td>
                                <td style="border: 1px solid #e5e7eb; padding: 12px;">${gasto.descripcion}</td>
                                <td style="border: 1px solid #e5e7eb; padding: 12px;">${gasto.categoria.nombre}</td>
                                <td style="border: 1px solid #e5e7eb; padding: 12px; text-align: right; font-weight: bold;">S/. ${gasto.monto}</td>
                            </tr>
            `;
        });
        
        reporteHTML += `
                        </tbody>
                    </table>
                </div>
                
                <div>
                    <h2 style="color: #374151; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">Deudas Fijas Activas</h2>
                    <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
                        <thead>
                            <tr style="background: #f9fafb;">
                                <th style="border: 1px solid #e5e7eb; padding: 12px; text-align: left;">Nombre</th>
                                <th style="border: 1px solid #e5e7eb; padding: 12px; text-align: center;">Día Vencimiento</th>
                                <th style="border: 1px solid #e5e7eb; padding: 12px; text-align: right;">Monto</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        deudasActivas.forEach(deuda => {
            reporteHTML += `
                            <tr>
                                <td style="border: 1px solid #e5e7eb; padding: 12px;">${deuda.nombre}</td>
                                <td style="border: 1px solid #e5e7eb; padding: 12px; text-align: center;">${deuda.fecha_vencimiento}</td>
                                <td style="border: 1px solid #e5e7eb; padding: 12px; text-align: right; font-weight: bold;">S/. ${deuda.monto}</td>
                            </tr>
            `;
        });
        
        reporteHTML += `
                        </tbody>
                    </table>
                </div>
                
                <div style="margin-top: 40px; text-align: center; color: #666; font-size: 12px;">
                    <p>Reporte generado automáticamente por Sistema de Gastos</p>
                </div>
            </div>
        `;
        
        // Abrir reporte en nueva ventana
        const ventanaReporte = window.open('', '_blank');
        ventanaReporte.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Reporte de Gastos - ${periodo}</title>
                <meta charset="utf-8">
                <style>
                    @media print {
                        body { margin: 0; }
                        .no-print { display: none; }
                    }
                </style>
            </head>
            <body>
                <div class="no-print" style="text-align: center; margin: 20px;">
                    <button onclick="window.print()" style="background: #2563eb; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; margin-right: 10px;">Imprimir</button>
                    <button onclick="window.close()" style="background: #6b7280; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;">Cerrar</button>
                </div>
                ${reporteHTML}
            </body>
            </html>
        `);
        ventanaReporte.document.close();
    }
}

// Dashboard
async function cargarReporte() {
    const mes = document.getElementById('filtroMes').value;
    const año = document.getElementById('filtroAño').value;
    
    const params = new URLSearchParams();
    if (mes) params.append('mes', mes);
    if (año) params.append('año', año);
    
    const reporte = await apiCall(`/gastos/reporte?${params}`);
    if (reporte) {
        document.getElementById('reporteContainer').innerHTML = `
            <div class="bg-white p-6 rounded-lg shadow">
                <h3 class="text-lg font-semibold mb-2">Total Gastos</h3>
                <p class="text-3xl font-bold text-red-600">S/. ${reporte.totalGastos}</p>
                <p class="text-sm text-gray-600">Período: ${reporte.periodo}</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow">
                <h3 class="text-lg font-semibold mb-2">Cantidad de Gastos</h3>
                <p class="text-3xl font-bold text-blue-600">${reporte.cantidadGastos}</p>
            </div>
            <div class="bg-white p-6 rounded-lg shadow">
                <h3 class="text-lg font-semibold mb-2">Promedio por Gasto</h3>
                <p class="text-3xl font-bold text-green-600">S/. ${reporte.cantidadGastos > 0 ? (reporte.totalGastos / reporte.cantidadGastos).toFixed(2) : 0}</p>
            </div>
        `;
        
        let categoriasHtml = '';
        for (const [categoria, monto] of Object.entries(reporte.gastosPorCategoria)) {
            categoriasHtml += `
                <div class="flex justify-between items-center mb-2">
                    <span>${categoria}</span>
                    <span class="font-semibold">S/. ${monto}</span>
                </div>
            `;
        }
        document.getElementById('gastosPorCategoria').innerHTML = categoriasHtml;
    }
}

async function cargarDeudasActivas() {
    const deudas = await apiCall('/deudas-fijas');
    if (deudas) {
        const deudasActivas = deudas.filter(d => d.activa);
        let html = '';
        deudasActivas.forEach(deuda => {
            html += `
                <div class="flex justify-between items-center mb-2">
                    <div>
                        <span class="font-medium">${deuda.nombre}</span>
                        <span class="text-sm text-gray-600 ml-2">Vence día ${deuda.fecha_vencimiento}</span>
                    </div>
                    <span class="font-semibold">S/. ${deuda.monto}</span>
                </div>
            `;
        });
        document.getElementById('deudasActivas').innerHTML = html;
    }
}

// Gastos
async function cargarGastos() {
    const gastos = await apiCall('/gastos');
    if (gastos) {
        let html = '';
        gastos.forEach(gasto => {
            html += `
                <tr class="border-t">
                    <td class="px-4 py-2">${new Date(gasto.fecha).toLocaleDateString()}</td>
                    <td class="px-4 py-2">${gasto.descripcion}</td>
                    <td class="px-4 py-2">${gasto.categoria.nombre}</td>
                    <td class="px-4 py-2 text-right font-semibold">S/. ${gasto.monto}</td>
                </tr>
            `;
        });
        document.getElementById('listaGastos').innerHTML = html;
    }
}

async function cargarCategoriasSelect() {
    const categorias = await apiCall('/categorias');
    if (categorias) {
        let html = '<option value="">Seleccionar categoría</option>';
        categorias.forEach(categoria => {
            html += `<option value="${categoria.id}">${categoria.nombre}</option>`;
        });
        document.getElementById('gastoCategoria').innerHTML = html;
    }
}

// Categorías
async function cargarCategorias() {
    const categorias = await apiCall('/categorias');
    if (categorias) {
        let html = '';
        categorias.forEach(categoria => {
            html += `
                <div class="border p-4 rounded-lg">
                    <h3 class="font-semibold text-lg">${categoria.nombre}</h3>
                    ${categoria.descripcion ? `<p class="text-gray-600 mt-2">${categoria.descripcion}</p>` : ''}
                </div>
            `;
        });
        document.getElementById('listaCategorias').innerHTML = html;
    }
}

// Deudas
async function cargarDeudas() {
    const deudas = await apiCall('/deudas-fijas');
    if (deudas) {
        let html = '';
        deudas.forEach(deuda => {
            html += `
                <tr class="border-t">
                    <td class="px-4 py-2">${deuda.nombre}</td>
                    <td class="px-4 py-2 text-right font-semibold">S/. ${deuda.monto}</td>
                    <td class="px-4 py-2 text-center">${deuda.fecha_vencimiento}</td>
                    <td class="px-4 py-2 text-center">
                        <span class="px-2 py-1 rounded text-sm ${deuda.activa ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                            ${deuda.activa ? 'Activa' : 'Inactiva'}
                        </span>
                    </td>
                    <td class="px-4 py-2 text-center">
                        <button onclick="toggleDeuda(${deuda.id})" class="px-3 py-1 rounded text-sm ${deuda.activa ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'} text-white">
                            ${deuda.activa ? 'Desactivar' : 'Activar'}
                        </button>
                    </td>
                </tr>
            `;
        });
        document.getElementById('listaDeudas').innerHTML = html;
    }
}

async function toggleDeuda(id) {
    await apiCall(`/deudas-fijas/${id}/toggle`, 'PATCH');
    cargarDeudas();
}

// Event Listeners
document.getElementById('formGasto').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        monto: parseFloat(document.getElementById('gastoMonto').value),
        descripcion: document.getElementById('gastoDescripcion').value,
        categoriaId: parseInt(document.getElementById('gastoCategoria').value),
        fecha: document.getElementById('gastoFecha').value
    };
    
    await apiCall('/gastos', 'POST', data);
    document.getElementById('formGasto').reset();
    // Establecer fecha actual por defecto
    document.getElementById('gastoFecha').value = new Date().toISOString().split('T')[0];
    cargarGastos();
});

document.getElementById('formCategoria').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        nombre: document.getElementById('categoriaNombre').value,
        descripcion: document.getElementById('categoriaDescripcion').value
    };
    
    await apiCall('/categorias', 'POST', data);
    document.getElementById('formCategoria').reset();
    cargarCategorias();
});

document.getElementById('formDeuda').addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = {
        nombre: document.getElementById('deudaNombre').value,
        monto: parseFloat(document.getElementById('deudaMonto').value),
        fechaVencimiento: parseInt(document.getElementById('deudaVencimiento').value)
    };
    
    await apiCall('/deudas-fijas', 'POST', data);
    document.getElementById('formDeuda').reset();
    cargarDeudas();
});

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    // Establecer fecha actual por defecto
    document.getElementById('gastoFecha').value = new Date().toISOString().split('T')[0];
    showSection('dashboard');
});
