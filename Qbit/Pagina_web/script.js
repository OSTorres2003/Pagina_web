const contenedor = document.getElementById("cursos-container");
const inputBusqueda = document.getElementById("busqueda");
const selectNivel = document.getElementById("nivel");
const contador = document.getElementById("contador");
//datos de los cursos a mostrar en cards
let cursos = [
  {
    "id": 1,
    "nombre": "Introducción a Programación",
    "nivel": "Novato",
    "estado": "Activo",
    "descripcion": "Fundamentos de lógica y pensamiento computacional.",
    "duracion": "20 horas"
  },
  {
    "id": 2,
    "nombre": "Fundamentos de Java",
    "nivel": "Aprendiz",
    "estado": "Activo",
    "descripcion": "Sintaxis, clases y POO para aplicaciones en Java.",
    "duracion": "25 horas"
  },
  {
    "id": 3,
    "nombre": "HTML y CSS",
    "nivel": "Novato",
    "estado": "Inactivo",
    "descripcion": "Estructura páginas con HTML y estilos con CSS.",
    "duracion": "15 horas"
  },
  {
    "id": 4,
    "nombre": "JavaScript Básico",
    "nivel": "Aprendiz",
    "estado": "Activo",
    "descripcion": "Variables, funciones y manipulación del DOM.",
    "duracion": "30 horas"
  },
  {
    "id": 5,
    "nombre": "SQL Inicial",
    "nivel": "Conocedor",
    "estado": "Activo",
    "descripcion": "Consultas, filtros y joins en bases de datos.",
    "duracion": "18 horas"
  }
];


inputBusqueda.addEventListener("input", renderizarCursos);// Eventos
selectNivel.addEventListener("change", renderizarCursos);


renderizarCursos();// Render inicial

function renderizarCursos() {
  const texto = inputBusqueda.value.toLowerCase();
  const nivel = selectNivel.value;

  const filtrados = cursos
    .filter(c => c.nombre.toLowerCase().includes(texto))
    .filter(c => nivel === "Todos" || c.nivel === nivel)
    .sort((a, b) => a.nombre.localeCompare(b.nombre));

  contenedor.innerHTML = "";

  filtrados.forEach(curso => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <div class="card-inner">
        <!-- Frente de la card -->
        <div class="card-front">
          <h3>${curso.nombre}</h3>
          <p><strong>Nivel:</strong> ${curso.nivel}</p>
          <p class="estado ${curso.estado}">Estado: ${curso.estado}</p>
        </div>
        <!-- Reverso de la card cuando de vuelta -->
        <div class="card-back">
          <h4>${curso.nombre}</h4>
          <p class="desc">${curso.descripcion}</p>
          <p><strong>Duración:</strong> ${curso.duracion}</p>
          <p><strong>Nivel:</strong> ${curso.nivel} · 
             <span class="estado ${curso.estado}">${curso.estado}</span></p>
        </div>
      </div>
    `;

    contenedor.appendChild(card);
  });

  contador.textContent = `Resultados: ${filtrados.length}`;// Render Final
}
