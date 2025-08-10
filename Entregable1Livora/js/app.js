/*
  Simulador: Lista de Tareas
  - Interacción por Consola + prompt/alert
  - Contenidos: variables, arrays, funciones, if/else, for, while
*/

// Variables y arrays
let seguir = true;
const tareas = []; 

// 1) Entrada → Procesamiento → Salida
function agregarTarea() {
  const titulo = prompt("Ingresá el título de la tarea:");
  if (titulo && titulo.trim() !== "") {
    tareas.push(titulo.trim());
    alert('Tarea agregada: "' + titulo + '"');
  } else {
    alert("No se agregó ninguna tarea.");
  }
}

// 2) Procesamiento → Salida
function listarTareas() {
  if (tareas.length === 0) {
    alert("No hay tareas para mostrar.");
    return;
  }
  console.clear();
  console.log("LISTA DE TAREAS");
  for (let i = 0; i < tareas.length; i++) {
    console.log((i + 1) + ") " + tareas[i]);
  }
  alert("Revisá la consola (F12) para ver la lista de tareas.");
}

// 3) Procesamiento → Salida
function mostrarResumen() {
  const total = tareas.length;
  const listado = total > 0 ? tareas.join(", ") : "(sin tareas)";
  alert("Resumen:\n- Total de tareas: " + total + "\n- Listado: " + listado);
}

// 4) Borrar tarea
function borrarTarea() {
  if (tareas.length === 0) {
    alert("No hay tareas para borrar.");
    return;
  }
  listarTareas();
  const num = parseInt(prompt("Número de tarea a borrar:"));
  if (!isNaN(num) && num >= 1 && num <= tareas.length) {
    const eliminada = tareas.splice(num - 1, 1);
    alert('Tarea eliminada: "' + eliminada[0] + '"');
  } else {
    alert("Número inválido.");
  }
}

// Menú principal
function menu() {
  while (seguir) {
    const opcion = prompt(
      " MENÚ \n" +
      "1) Agregar tarea\n" +
      "2) Listar tareas\n" +
      "3) Mostrar resumen\n" +
      "4) Borrar tarea\n" +
      "5) Salir\n\n" +
      "Elegí una opción (1-5):"
    );

    if (opcion === "1") {
      agregarTarea();
    } else if (opcion === "2") {
      listarTareas();
    } else if (opcion === "3") {
      mostrarResumen();
    } else if (opcion === "4") {
      borrarTarea();
    } else if (opcion === "5") {
      const confirma = confirm("¿Seguro que querés salir?");
      if (confirma) seguir = false;
    } else {
      alert("Opción inválida.");
    }
  }
  alert("¡Programa finalizado!");
}

// Inicio
menu();
