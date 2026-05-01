import './style.css';

const formNuevo = document.querySelector('#form-nuevo-vendedor');

formNuevo.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nom_ven = document.querySelector('#nom_ven').value.trim();
    const ape_ven = document.querySelector('#ape_ven').value.trim();
    const correo = document.querySelector('#correo').value.trim();
    const id_dis = document.querySelector('#id_dis').value.trim();
    const btnSubmit = formNuevo.querySelector('button[type="submit"]');

    if (!nom_ven || !ape_ven || !correo || !id_dis) {
        alert("Por favor complete todos los campos obligatorios.");
        return;
    }

    try {
        btnSubmit.disabled = true;
        btnSubmit.textContent = "Guardando...";

        const response = await fetch('http://localhost:3000/api/vendedores', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nom_ven, ape_ven, correo, id_dis })
        });

        if (response.ok) {
            btnSubmit.textContent = "¡Guardado!";
            btnSubmit.classList.add('success-state');
            
            setTimeout(() => {
                window.location.href = 'vendedores.html';
            }, 600);
        } else {
            const err = await response.json();
            alert("Error al guardar: " + (err.message || 'Verifique el ID del distrito.'));
            btnSubmit.disabled = false;
            btnSubmit.textContent = "Guardar Vendedor";
        }

    } catch (error) {
        console.error("Error al conectar con la API:", error);
        alert("Error de conexión con el servidor.");
        btnSubmit.disabled = false;
        btnSubmit.textContent = "Guardar Vendedor";
    }
});
