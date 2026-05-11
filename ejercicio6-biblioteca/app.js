// 1. Array de objetos inicial (Consigna: Colección de objetos)
let biblioteca = [
    { titulo: "El Aleph", autor: "Jorge Luis Borges" },
    { titulo: "Cien años de soledad", autor: "Gabriel García Márquez" }
];

// 2. Función para mostrar los libros en el HTML (usando ul)
function renderizarBiblioteca() {
    const lista = document.getElementById('lista-libros');
    lista.innerHTML = ""; // Limpiamos la lista antes de volver a dibujar

    biblioteca.forEach((libro, index) => {
        lista.innerHTML += `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <strong>${libro.titulo}</strong> - ${libro.autor}
                </div>
                <button onclick="eliminarLibro(${index})" class="btn btn-sm btn-danger">Eliminar</button>
            </li>`;
    });
}

// 3. Función para agregar un nuevo objeto libro
function agregarLibro() {
    const t = document.getElementById('titulo').value;
    const a = document.getElementById('autor').value;

    if (t === "" || a === "") {
        alert("Por favor, completa ambos campos.");
        return;
    }

    //nuevo objeto y lo metemos al array
    const nuevoLibro = { titulo: t, autor: a };
    biblioteca.push(nuevoLibro);

    // Limpiamos los inputs y actualizamos la vista
    document.getElementById('titulo').value = "";
    document.getElementById('autor').value = "";
    renderizarBiblioteca();
}

// 4. Función para eliminar
function eliminarLibro(index) {
    biblioteca.splice(index, 1);
    renderizarBiblioteca();
}

// Llamamos a la función
renderizarBiblioteca();