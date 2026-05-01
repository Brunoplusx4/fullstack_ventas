import './style.css'

const tablaDistritos = document.querySelector('#lista-distritos');
const inputBuscador = document.querySelector('#buscador');
const contenedorPaginacion = document.querySelector('#paginacion');

let paginaActual = 1;
const limitePorPagina = 10;
let busquedaActual = '';

async function obtenerDistritos() {
  try {
    const url = `http://localhost:3000/api/distritos?page=${paginaActual}&limit=${limitePorPagina}&search=${encodeURIComponent(busquedaActual)}`;
    const response = await fetch(url);
    const { data, total, totalPaginas } = await response.json();

    if (data.length === 0) {
      tablaDistritos.innerHTML = `<tr><td colspan="5" class="text-center empty-state">No se encontraron resultados</td></tr>`;
    } else {
      tablaDistritos.innerHTML = data.map(d => `
        <tr class="fade-in">
          <td><span class="badge">${d.id_dis}</span></td>
          <td class="fw-500">${d.nom_dis}</td>
          <td><span class="postal-code">${d.cod_postal}</span></td>
          <td>${d.supervisor ? '🛡️ ' + d.supervisor : '<em class="text-secondary">Sin asignar</em>'}</td>
          <td class="actions-cell">
            <button class="btn-icon btn-edit" title="Editar" onclick="abrirModal(${d.id_dis}, '${d.nom_dis.replace(/'/g, "\\'")}', '${d.cod_postal}', '${(d.supervisor || '').replace(/'/g, "\\'")}')">✏️</button>
            <button class="btn-icon btn-delete" title="Eliminar" onclick="eliminarDistrito(${d.id_dis})">🗑️</button>
          </td>
        </tr>
      `).join('');
    }

    renderizarPaginacion(totalPaginas);

  } catch (error) {
    console.error("Error al conectar con la API:", error);
    tablaDistritos.innerHTML = `<tr><td colspan="5" class="text-center text-error">Error de conexión con el servidor backend</td></tr>`;
  }
}

// Lógica de Eliminación
window.eliminarDistrito = async (id) => {
  if (confirm("¿Estás seguro de que deseas eliminar este distrito? Esta acción no se puede deshacer.")) {
    try {
      const response = await fetch(`http://localhost:3000/api/distritos/${id}`, { method: 'DELETE' });
      if (response.ok) {
        obtenerDistritos();
      } else {
        const error = await response.json();
        alert(error.message || "Error al eliminar");
      }
    } catch (err) {
      alert("Error de conexión al eliminar.");
    }
  }
};

// Lógica de Edición (Modal)
const modalEditar = document.getElementById('modal-editar');
const formEditar = document.getElementById('form-editar-distrito');

window.abrirModal = (id, nom, cod, sup) => {
  document.getElementById('edit_id_dis').value = id;
  document.getElementById('edit_nom_dis').value = nom;
  document.getElementById('edit_cod_postal').value = cod;
  document.getElementById('edit_supervisor').value = sup;
  modalEditar.classList.add('active');
};

window.cerrarModal = () => {
  modalEditar.classList.remove('active');
};

formEditar.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('edit_id_dis').value;
  const nom_dis = document.getElementById('edit_nom_dis').value;
  const cod_postal = document.getElementById('edit_cod_postal').value;
  const supervisor = document.getElementById('edit_supervisor').value;

  try {
    const response = await fetch(`http://localhost:3000/api/distritos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nom_dis, cod_postal, supervisor })
    });
    if (response.ok) {
      cerrarModal();
      obtenerDistritos();
    } else {
      const error = await response.json();
      alert(error.message || "Error al actualizar");
    }
  } catch (err) {
    alert("Error de conexión al actualizar.");
  }
});

function renderizarPaginacion(totalPaginas) {
  if (totalPaginas <= 1) {
    contenedorPaginacion.innerHTML = '';
    return;
  }

  let botones = '';
  
  // Botón Anterior
  botones += `<button class="page-btn ${paginaActual === 1 ? 'disabled' : ''}" 
              ${paginaActual === 1 ? 'disabled' : ''} 
              onclick="cambiarPagina(${paginaActual - 1})">
              Anterior
            </button>`;

  // Números de página
  for (let i = 1; i <= totalPaginas; i++) {
    botones += `<button class="page-btn ${paginaActual === i ? 'active' : ''}" 
                onclick="cambiarPagina(${i})">
                ${i}
              </button>`;
  }

  // Botón Siguiente
  botones += `<button class="page-btn ${paginaActual === totalPaginas ? 'disabled' : ''}" 
              ${paginaActual === totalPaginas ? 'disabled' : ''} 
              onclick="cambiarPagina(${paginaActual + 1})">
              Siguiente
            </button>`;

  contenedorPaginacion.innerHTML = botones;
}

// Global scope expose for inline handlers
window.cambiarPagina = (nuevaPagina) => {
  paginaActual = nuevaPagina;
  obtenerDistritos();
}

inputBuscador.addEventListener('input', (e) => {
  busquedaActual = e.target.value;
  paginaActual = 1; // resetear a página 1 al buscar
  obtenerDistritos();
});

// Init
obtenerDistritos();