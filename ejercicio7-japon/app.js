// 7) Array de objetos JapanCitys 
const JapanCitys = [
    { nombre: "Tokio", poblacion: "14M", area: "2194km²", img: "japon.jpg", altitud: "40m", clima: "Templado" },
    { nombre: "Osaka", poblacion: "2.7M", area: "225km²", img: "osaka.jpg", altitud: "5m", clima: "Húmedo" },
    { nombre: "Kioto", poblacion: "1.4M", area: "827km²", img: "kioto.jpg", altitud: "50m", clima: "Templado" },
    { nombre: "Hiroshima", poblacion: "1.2M", area: "900km²", img: "hiroshima.jpg", altitud: "3m", clima: "Húmedo" },
    { nombre: "Sapporo", poblacion: "1.9M", area: "1121km²", img: "sapporo.jpg", altitud: "29m", clima: "Frío" },
    { nombre: "Yokohama", poblacion: "3.96M", area: "437.38km²", img: "Japan_Yokohama.jpg", altitud: " 5-22m", clima: "Húmedo" }
];

let html = '<div class="row text-start">';
JapanCitys.forEach((c, index) => {
    html += `
        <div class="col-md-4 mb-4">
            <div class="card h-100">
                <img src="${c.img}" class="card-img-top" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${c.nombre}</h5>
                    <p class="card-text small">Población: ${c.poblacion} | Área: ${c.area}</p>
                </div>
            </div>
        </div>`;
});
html += '</div>';
document.getElementById('resultado').innerHTML = html;