import './style.css';

const formNuevo = document.querySelector('#form-nuevo-distrito');

formNuevo.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nom_dis = document.querySelector('#nom_dis').value.trim();
    const cod_postal = document.querySelector('#cod_postal').value.trim();
    const supervisor = document.querySelector('#supervisor').value.trim();
    const btnSubmit = formNuevo.querySelector('button[type="submit"]');

    if (!nom_dis || !cod_postal) {
        alert("Por favor complete los campos obligatorios.");
        return;
    }

    try {
        btnSubmit.disabled = true;
        btnSubmit.textContent = "Guardando...";

        const response = await fetch('http://localhost:3000/api/distritos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nom_dis, cod_postal, supervisor })
        });

        if (response.ok) {
            // Animación sutil antes de redirigir
            btnSubmit.textContent = "¡Guardado!";
            btnSubmit.classList.add('success-state');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 600);
        } else {
            const err = await response.json();
            alert("Error al guardar: " + (err.message || 'Desconocido'));
            btnSubmit.disabled = false;
            btnSubmit.textContent = "Guardar Distrito";
        }

    } catch (error) {
        console.error("Error al conectar con la API:", error);
        alert("Error de conexión con el servidor.");
        btnSubmit.disabled = false;
        btnSubmit.textContent = "Guardar Distrito";
    }
});
