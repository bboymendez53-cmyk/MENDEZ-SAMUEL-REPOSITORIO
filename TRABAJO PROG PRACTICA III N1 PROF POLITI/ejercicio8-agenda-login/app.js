// 1. Objeto vacío para guardar el registro
let usuarioRegistrado = {
    user: "",
    pass: ""
};

// 2. Array de la Agenda
const contactos = [
    { nombre: "Samuel Mendez", tel: "3865517042" },
    { nombre: "Profe Programación", tel: "381-4211050" },
    { nombre: "UTN FRT", tel: "421-1050" }
];

// --- FUNCIÓN DE REGISTRO ---
function registrarUsuario() {
    const u = document.getElementById('regUser').value;
    const p = document.getElementById('regPass').value;

    if (u === "" || p === "") {
        alert("Por favor, completa los campos de registro.");
    } else {
        // para gurdar los datos
        usuarioRegistrado.user = u;
        usuarioRegistrado.pass = p;

        alert("¡Registro exitoso! Ahora inicia sesión.");
        
        // Cambiamos de sección
        document.getElementById('section-registro').classList.add('d-none');
        document.getElementById('section-login').classList.remove('d-none');
    }
}

// --- FUNCIÓN DE LOGIN ---
function validarAcceso() {
    const uLogin = document.getElementById('loginUser').value;
    const pLogin = document.getElementById('loginPass').value;

    // Comparamos con lo que guardamos en el objeto usuarioRegistrado
    if (uLogin === usuarioRegistrado.user && pLogin === usuarioRegistrado.pass) {
        document.getElementById('section-login').classList.add('d-none');
        document.getElementById('section-agenda').classList.remove('d-none');
        mostrarTabla();
    } else {
        alert("Datos incorrectos. Recordá el usuario que creaste.");
    }
}

// -- FUNCIÓN DE TABLA --
function mostrarTabla() {
    let tabla = `
        <table class="table table-hover border">
            <thead class="table-dark">
                <tr><th>Nombre</th><th>Teléfono</th></tr>
            </thead>
            <tbody>`;
    
    contactos.forEach(c => {
        tabla += `<tr><td>${c.nombre}</td><td>${c.tel}</td></tr>`;
    });

    tabla += `</tbody></table>`;
    document.getElementById('tabla-container').innerHTML = tabla;
}