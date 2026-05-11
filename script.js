const alumno = {
    nombre: "Carlos Samuel",
    apellido: "Mendez",
    legajo: "63459",
    fechaNacimiento: "04/10/2001",
    dni: "43.709.081",
    añoCursado: "segundo año",
    email: "bboymendez53@gmail.com",
    carrera: "Tecnicatura en Programación",
    promedio: "8.5"
};

function mostrarDatos() {
    const contenedor = document.getElementById('perfil-container');
    
   
    contenedor.innerHTML = `
        <div class="card shadow" style="width: 22rem;">
            <div class="card-body">
                <h5 class="card-title text-primary">${alumno.nombre} ${alumno.apellido}</h5>
                <h6 class="card-subtitle mb-2 text-muted">Legajo: ${alumno.legajo}</h6>
                <p class="card-text">
                    Hola, soy estudiante de la <b>UTN FRT</b> en la carrera de ${alumno.carrera}. 
                    Actualmente curso el año ${alumno.añoCursado}.
                </p>
                <p class="small"><b>DNI:</b> ${alumno.dni}<br><b>Email:</b> ${alumno.email}</p>
            </div>
        </div>
    `;
}


window.onload = mostrarDatos;