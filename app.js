// Array donde se guardan las tareas como objetos
const tareas = [];

// Función principal: valida, guarda y renderiza
function agregar() {
  const input = document.getElementById('inputTarea');
  const error = document.getElementById('error');
  const texto = input.value.trim();

  // Validación: no permitir campo vacío
  if (!texto) {
    error.textContent = 'El campo no puede estar vacío.';
    return;
  }

  // Limpiar error y agregar tarea al array
  error.textContent = '';
  tareas.push({ texto: texto, completada: false });
  input.value = '';

  renderizar();
}

// Alterna el estado completada/pendiente de una tarea
function toggleCompletada(index) {
  tareas[index].completada = !tareas[index].completada;
  renderizar();
}

// Reconstruye la lista en el DOM desde el array
function renderizar() {
  const lista = document.getElementById('lista');
  lista.innerHTML = '';

  tareas.forEach(function(tarea, i) {
    const li = document.createElement('li');

    // classList.toggle según estado
    if (tarea.completada) {
      li.classList.add('completada');
    }

    li.textContent = tarea.texto;
    li.onclick = function() {
      toggleCompletada(i);
    };

    lista.appendChild(li);
  });
}

// También funciona presionando Enter
document.getElementById('inputTarea').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') agregar();
});
