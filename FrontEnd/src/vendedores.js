import './style.css'

const tablaVendedores = document.querySelector('#lista-vendedores');
const inputBuscador = document.querySelector('#buscador');

let busquedaActual = '';

async function obtenerVendedores() {
  try {
    const url = `http://localhost:3000/api/vendedores?search=${encodeURIComponent(busquedaActual)}`;
    const response = await fetch(url);
    const datos = await response.json();

    if (datos.length === 0) {
      tablaVendedores.innerHTML = `<tr><td colspan="6" class="text-center empty-state">No se encontraron resultados</td></tr>`;
    } else {
      tablaVendedores.innerHTML = datos.map(v => `
        <tr class="fade-in">
          <td><span class="badge">${v.id_ven}</span></td>
          <td class="fw-500">${v.nom_ven}</td>
          <td>${v.ape_ven}</td>
          <td>${v.correo}</td>
          <td><span class="postal-code">${v.nom_dis || 'Sin Distrito'}</span></td>
          <td class="actions-cell">
            <button class="btn-icon btn-edit" title="Editar" onclick="abrirModal(${v.id_ven}, '${v.nom_ven.replace(/'/g, "\\'")}', '${v.ape_ven.replace(/'/g, "\\'")}', '${v.correo}', ${v.id_dis || 1})">✏️</button>
            <button class="btn-icon btn-delete" title="Eliminar" onclick="eliminarVendedor(${v.id_ven})">🗑️</button>
          </td>
        </tr>
      `).join('');
    }

  } catch (error) {
    console.error("Error al conectar con la API:", error);
    tablaVendedores.innerHTML = `<tr><td colspan="6" class="text-center text-error">Error de conexión con el servidor backend</td></tr>`;
  }
}

// Lógica de Eliminación
window.eliminarVendedor = async (id) => {
  if (confirm("¿Estás seguro de que deseas eliminar este vendedor? Esta acción es irreversible.")) {
    try {
      const response = await fetch(`http://localhost:3000/api/vendedores/${id}`, { method: 'DELETE' });
      if (response.ok) {
        obtenerVendedores();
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
const modalEditar = document.getElementById('modal-editar-vendedor');
const formEditar = document.getElementById('form-editar-vendedor');

window.abrirModal = (id_ven, nom, ape, cor, id_dis) => {
  document.getElementById('edit_id_ven').value = id_ven;
  document.getElementById('edit_nom_ven').value = nom;
  document.getElementById('edit_ape_ven').value = ape;
  document.getElementById('edit_correo').value = cor;
  document.getElementById('edit_id_dis').value = id_dis;
  modalEditar.classList.add('active');
};

window.cerrarModal = () => {
  modalEditar.classList.remove('active');
};

if(formEditar) {
  formEditar.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('edit_id_ven').value;
    const nom_ven = document.getElementById('edit_nom_ven').value;
    const ape_ven = document.getElementById('edit_ape_ven').value;
    const correo = document.getElementById('edit_correo').value;
    const id_dis = document.getElementById('edit_id_dis').value;

    try {
      const response = await fetch(`http://localhost:3000/api/vendedores/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom_ven, ape_ven, correo, id_dis })
      });
      if (response.ok) {
        cerrarModal();
        obtenerVendedores();
      } else {
        const error = await response.json();
        alert(error.message || "Error al actualizar (Verifique ID de Distrito)");
      }
    } catch (err) {
      alert("Error de conexión al actualizar.");
    }
  });
}

inputBuscador.addEventListener('input', (e) => {
  busquedaActual = e.target.value;
  obtenerVendedores();
});

obtenerVendedores();