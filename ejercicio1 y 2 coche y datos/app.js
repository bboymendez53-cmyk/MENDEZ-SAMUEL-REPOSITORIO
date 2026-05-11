function crearAuto() {
    //valores de los inputs
    const marca = document.getElementById('marca').value;
    const modelo = document.getElementById('modelo').value;
    const anio = document.getElementById('anio').value;

    // Validación simple
    if (marca === "" || modelo === "" || anio === "") {
        alert("Por favor, completa todos los campos del vehículo.");
        return;
    }

    // 2. CREACIÓN DEL OBJETO
    const miAuto = {
        marca: marca,
        modelo: modelo,
        anio: anio,
        
        describir: function() {
            return `Tu vehículo es un <strong>${this.marca} ${this.modelo}</strong> del año <strong>${this.anio}</strong>.`;
        }
    };

    // 3. Mostrar el resultado en el HTML
    const contenedor = document.getElementById('resultado-auto');
    const detalle = document.getElementById('detalle-auto');

    detalle.innerHTML = miAuto.describir();
    contenedor.classList.remove('d-none'); // Hacemos aparecer el cuadro azul
    
    // Animación de feedback
    contenedor.style.animation = "pulse 0.5s";
}