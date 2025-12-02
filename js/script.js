// Datos iniciales de mis series
let misSeries = [
  { id: 1, titulo: "The Vampire Diaries", plataforma: "HBO", estado: "vista", valoracion: 5 },
  { id: 2, titulo: "ShadowHunters", plataforma: "Netflix", estado: "vista", valoracion: 4 },
  { id: 3, titulo: "The Crown", plataforma: "Netflix", estado: "pendiente", valoracion: 0 },
];

// Elementos del HTML
const listaSeries = document.getElementById('lista-series');
const formularioSeries = document.getElementById('formulario-series');
const contadorPendientes = document.getElementById('contador-pendientes');
const contadorVistas = document.getElementById('contador-vistas');

// Función para establecer las estrellas de valoración ⭐️
function obtenerEstrellasHtml(valoracion) {
  let htmlEstrellas = '';
  for (let i = 1; i <= 5; i++) {
    htmlEstrellas += i <= valoracion ? '★' : '☆';
  }
  return htmlEstrellas;
}

// Función principal para pintar series
function pintarSeries() {
  listaSeries.innerHTML = '';

  misSeries.forEach(function (serie) {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta-serie';

    const estaVista = serie.estado === 'vista';
    const textoEstado = estaVista ? 'Vista' : 'Pendiente';
    const claseEstado = estaVista ? 'vista' : 'pendiente';

    const htmlBotonAccion = !estaVista
      ? `<button class="boton-accion boton-marcar-vista" onclick="mostrarModalValoracion(${serie.id})">✓ Marcar vista</button>`
      : `<span></span>`;

    const htmlEstrellas = (estaVista && serie.valoracion > 0)
      ? `<div class="estrellas-valoracion">${obtenerEstrellasHtml(serie.valoracion)}</div>`
      : '';

    tarjeta.innerHTML = `
      <div>
        <div class="cabecera-tarjeta">
          <h3 class="titulo-serie">${serie.titulo}</h3>
          <span class="etiqueta-estado ${claseEstado}">${textoEstado}</span>
        </div>
        <p class="plataforma-serie">${serie.plataforma}</p>
        <div class="cuerpo-tarjeta">
          ${htmlEstrellas}
        </div>
      </div>
      <div class="acciones-tarjeta">
        ${htmlBotonAccion}
        <button class="boton-accion boton-eliminar" onclick="eliminarSerie(${serie.id})">Eliminar</button>
      </div>
    `;

    listaSeries.appendChild(tarjeta);
  });

  calcularEstadisticas();
}

// Contadores
function calcularEstadisticas() {
  const pendientes = misSeries.filter(s => s.estado === 'pendiente').length;
  const vistas = misSeries.filter(s => s.estado === 'vista').length;

  contadorPendientes.textContent = pendientes;
  contadorVistas.textContent = vistas;
}

// Añadir serie desde formulario
formularioSeries.addEventListener('submit', function (evento) {
  evento.preventDefault();
  const titulo = document.getElementById('titulo').value;
  const plataforma = document.getElementById('plataforma').value;
  const estado = document.getElementById('estado').value;
  const valoracion = parseInt(document.getElementById('valoracion').value) || 0;

  const nuevaSerie = {
    id: Date.now(),
    titulo,
    plataforma,
    estado,
    valoracion
  };

  misSeries.push(nuevaSerie);
  pintarSeries();
  formularioSeries.reset();
});

// Función global para eliminar serie
window.eliminarSerie = function (id) {
  if (confirm('¿Estás seguro de que quieres eliminar esta serie?')) {
    misSeries = misSeries.filter(s => s.id !== id);
    pintarSeries();
  }
};

// Valoración de una serie que teniamos pendiente
window.mostrarModalValoracion = function (idSerie) {
  const serie = misSeries.find(s => s.id === idSerie);
  if (!serie) return;

  const modalFondo = document.createElement('div');
  modalFondo.className = 'modal-fondo';

  const modalContenido = document.createElement('div');
  modalContenido.className = 'modal-contenido';
  modalContenido.innerHTML = `
    <h3>Valora "${serie.titulo}"</h3>
    <div id="estrellas-modal"></div>
    <button id="confirmar-valoracion">Confirmar</button>
  `;
  modalFondo.appendChild(modalContenido);
  document.body.appendChild(modalFondo);

  const estrellasDiv = modalContenido.querySelector('#estrellas-modal');
  let valoracion = 0;

  // Crear estrellas que podemos pulsar
  for (let i = 1; i <= 5; i++) {
    const estrella = document.createElement('span');
    estrella.textContent = '☆';
    estrella.dataset.valor = i;
    estrellasDiv.appendChild(estrella);

    estrella.addEventListener('mouseenter', () => actualizarEstrellas(i));
    estrella.addEventListener('mouseleave', () => actualizarEstrellas(valoracion));
    estrella.addEventListener('click', () => {
      valoracion = i;
      actualizarEstrellas(valoracion);
    });
  }

  function actualizarEstrellas(n) {
    Array.from(estrellasDiv.children).forEach((estrella, idx) => {
      estrella.textContent = idx < n ? '★' : '☆';
    });
  }

  modalContenido.querySelector('#confirmar-valoracion').addEventListener('click', () => {
    if (valoracion === 0) {
      alert('Debes seleccionar al menos 1 estrella');
      return;
    }
    serie.estado = 'vista';
    serie.valoracion = valoracion;
    pintarSeries();
    document.body.removeChild(modalFondo);
  });
};

// Inicializar la aplicación
pintarSeries();
