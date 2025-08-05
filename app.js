/* 
const comidas = [
  { nombre: "Tacos", img: "./Imagenes/christine-siracusa-vzX2rgUbQXM-unsplash.jpg" },
  { nombre: "Sushi", img: "./Imagenes/anthony-espinosa-InCMGusiAvA-unsplash.jpg" },
  { nombre: "Pizza", img: "./Imagenes/fatima-akram-uU0Anw-8Vsg-unsplash.jpg" },
  { nombre: "Pozole", img: "./Imagenes/pozole-rojo-de-puerco.jpg" },
  { nombre: "Birria", img: "./Imagenes/nahima-aparicio-mVFWnSFLT4Y-unsplash.jpg" },
  { nombre: "Ramen", img: "./Imagenes/ramen-7238669_1920.jpg" },
  { nombre: "Hamburguesas", img: "./Imagenes/eiliv-aceron-uBigm8w_MpA-unsplash.jpg" },
  { nombre: "Enchiladas", img: "./Imagenes/GreenChickenEnchiladas_9.jpg" },
  { nombre: "Comida china", img: "./Imagenes/israel-albornoz--SsC5Fpp-9o-unsplash.jpg" },
  { nombre: "Pambazo", img: "./Imagenes/Pambazo_41.jpg" }
];

let current = 0;
let comidaSeleccionada = null;

const container = document.getElementById("card-container");
const result = document.getElementById("result");

function mostrarComida(index) {
  if (index >= comidas.length) {
    container.innerHTML = "<p>¡Ya no hay más comidas!</p>";
    return;
  }
  container.innerHTML = `
    <img src="${comidas[index].img}" alt="${comidas[index].nombre}" />
    <h2>${comidas[index].nombre}</h2>
  `;
}

document.getElementById("yesBtn").onclick = () => {
  comidaSeleccionada = comidas[current].nombre;
  mostrarComida(++current);
};

document.getElementById("noBtn").onclick = () => {
  mostrarComida(++current);
};

document.getElementById("findRestaurants").onclick = () => {
  if (!comidaSeleccionada) {
    result.innerHTML = "Elige una comida primero.";
    return;
  }

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      const { latitude, longitude } = pos.coords;
      const query = encodeURIComponent(comidaSeleccionada);
      const mapsUrl = \`https://www.google.com/maps/search/\${query}/@\${latitude},\${longitude},15z\`;
      result.innerHTML = \`<a href="\${mapsUrl}" target="_blank">Ver lugares para comer \${comidaSeleccionada} cerca de ti 🍽️</a>\`;
    });
  } else {
    result.innerText = "No se pudo obtener tu ubicación.";
  }
};

mostrarComida(current);


Primera version

*/


// Datos de las comidas, con rutas relativas a la carpeta Imagenes
const comidas = [
  { nombre: "Tacos", img: "./Imagenes/christine-siracusa-vzX2rgUbQXM-unsplash.jpg" },
  { nombre: "Sushi", img: "./Imagenes/anthony-espinosa-InCMGusiAvA-unsplash.jpg" },
  { nombre: "Pizza", img: "./Imagenes/fatima-akram-uU0Anw-8Vsg-unsplash.jpg" },
  { nombre: "Pozole", img: "./Imagenes/pozole-rojo-de-puerco.jpg" },
  { nombre: "Birria", img: "./Imagenes/nahima-aparicio-mVFWnSFLT4Y-unsplash.jpg" },
  { nombre: "Ramen", img: "./Imagenes/ramen-7238669_1920.jpg" },
  { nombre: "Hamburguesas", img: "./Imagenes/eiliv-aceron-uBigm8w_MpA-unsplash.jpg" },
  { nombre: "Enchiladas", img: "./Imagenes/GreenChickenEnchiladas_9.webp" },
  { nombre: "Comida china", img: "./Imagenes/israel-albornoz--SsC5Fpp-9o-unsplash.jpg" },
  { nombre: "Pambazo", img: "./Imagenes/Pambazo_41.jpg" }
];

// Elementos del DOM
const cardContainer = document.getElementById('card-container');
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const resultDiv = document.getElementById('result');
const findBtn = document.getElementById('findRestaurants');

// Índice de la comida actual
let currentIndex = 0;

// Función para mostrar una comida en la tarjeta
function mostrarComida(index) {
  // Limpiar el contenedor
  cardContainer.innerHTML = '';
  const comida = comidas[index];
  // Crear tarjeta
  const card = document.createElement('div');
  card.classList.add('card');
  // Imagen
  const img = document.createElement('img');
  img.src = comida.img;
  img.alt = comida.nombre;
  // Título
  const title = document.createElement('h2');
  title.textContent = comida.nombre;
  // Agregar a la tarjeta
  card.appendChild(img);
  card.appendChild(title);
  // Agregar tarjeta al contenedor
  cardContainer.appendChild(card);
}

// Acción al hacer clic en "Sí"
yesBtn.addEventListener('click', () => {
  resultDiv.textContent = `¡Elegiste ${comidas[currentIndex].nombre}!`;
});

// Acción al hacer clic en "No" para pasar a la siguiente comida
noBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % comidas.length;
  mostrarComida(currentIndex);
  resultDiv.textContent = '';
});

// Evento para mostrar la primera comida cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  mostrarComida(currentIndex);
});

// Botón de "Buscar restaurantes"
findBtn.addEventListener('click', () => {
  // De momento solo muestra un mensaje; puedes integrar aquí la búsqueda real de restaurantes
  resultDiv.textContent = `Buscando restaurantes para ${comidas[currentIndex].nombre}...`;
});

