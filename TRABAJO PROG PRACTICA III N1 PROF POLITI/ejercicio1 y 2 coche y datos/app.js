// 1. Carga de datos del objeto Coche
const Coche = {
    marca: prompt("Ingrese Marca:"),
    modelo: prompt("Ingrese Modelo:"),
    anio: parseInt(prompt("Ingrese Año:")),
    color: prompt("Ingrese Color:"),
    estado: prompt("Ingrese Estado:"),
    precio: prompt("Ingrese Precio:"),
    // Método para la edad (Punto 2)
    calcEdad: function() {
        return new Date().getFullYear() - this.anio;
    }
};

// 2. Referencia al contenedor
const contenedor = document.getElementById('resultado');


contenedor.innerHTML = `
    <div class="text-center">
        <img src="auto.jpg" class="img-fluid mb-4 shadow-sm" style="border-radius: 15px; max-height: 200px;">
    </div>

    <div class="list-group shadow-sm">
        <div class="list-group-item"><strong>Marca:</strong> ${Coche.marca}</div>
        <div class="list-group-item"><strong>Modelo:</strong> ${Coche.modelo}</div>
        <div class="list-group-item"><strong>Año:</strong> ${Coche.anio}</div>
        <div class="list-group-item"><strong>Color:</strong> ${Coche.color}</div>
        <div class="list-group-item"><strong>Estado:</strong> ${Coche.estado}</div>
        <div class="list-group-item bg-light text-primary">
            <h5><strong>Precio:</strong> $${Coche.precio}</h5>
        </div>
    </div>
    
    <h3 class="text-center mt-4 text-secondary">Antigüedad: ${Coche.calcEdad()} años</h3>
`;