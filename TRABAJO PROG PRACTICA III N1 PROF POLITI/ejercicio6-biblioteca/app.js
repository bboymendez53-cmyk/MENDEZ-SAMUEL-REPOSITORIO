// 6) Gestión de Biblioteca [cite: 23]
const LibrosTotales = [];

// Cargamos dos libros para el ejemplo
for(let i = 0; i < 2; i++) {
    LibrosTotales.push({
        titulo: prompt("Título del libro:"),
        autor: prompt("Autor:"),
        genero: prompt("Género:"),
        anio: prompt("Año:")
    });
}

// Mostrar en listas desordenadas (ul)
let listado = "";
LibrosTotales.forEach(l => {
    listado += `
        <ul class="list-group mb-4 shadow-sm">
            <li class="list-group-item active bg-primary">${l.titulo}</li>
            <li class="list-group-item">Autor: ${l.autor}</li>
            <li class="list-group-item">Género: ${l.genero}</li>
            <li class="list-group-item">Publicado: ${l.anio}</li>
        </ul>`;
});
document.getElementById('resultado').innerHTML = listado;