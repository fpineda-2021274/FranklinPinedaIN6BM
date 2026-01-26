let listaTareas = [];

function agregarTarea() {
    const tareaInput = document.getElementById('nueva-tarea');
    const prioridadSelect = document.getElementById('prioridad');
    const tarea = tareaInput.value.trim();
    const prioridad = prioridadSelect.value;

    if(tarea === "") return alert("Ingresa una tarea");

    listaTareas.push({tarea, prioridad});
    tareaInput.value = "";
    mostrarTareas();
}

function mostrarTareas() {
    const ul = document.getElementById('lista-tareas');
    ul.innerHTML = "";

    // Ordenar por prioridad (Alta > Media > Baja)
    const orden = { 'Alta': 1, 'Media': 2, 'Baja': 3 };
    listaTareas.sort((a,b) => orden[a.prioridad] - orden[b.prioridad]);

    listaTareas.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = `${item.tarea} [${item.prioridad}]`;

        const btnEditar = document.createElement('button');
        btnEditar.textContent = "Editar";
        btnEditar.onclick = () => editarTarea(index);

        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = "Eliminar";
        btnEliminar.onclick = () => eliminarTarea(index);

        li.appendChild(btnEditar);
        li.appendChild(btnEliminar);
        ul.appendChild(li);
    });
}

function editarTarea(index) {
    const nueva = prompt("Editar tarea:", listaTareas[index].tarea);
    if(nueva) {
        listaTareas[index].tarea = nueva;
        mostrarTareas();
    }
}

function eliminarTarea(index) {
    listaTareas.splice(index, 1);
    mostrarTareas();
}


// Cargar contactos existentes o crear array vacío
let contactos = JSON.parse(localStorage.getItem('contactos')) || [];

// Capturar el formulario
const form = document.getElementById('form-nuevo-contacto');

form.addEventListener('submit', function(e){
    e.preventDefault();

    // Capturar datos del formulario
    const nombre = document.getElementById('nombre').value;
    const telefono = document.getElementById('telefono').value;
    const correo = document.getElementById('correo').value;
    const direccion = document.getElementById('direccion').value;
    const notas = document.getElementById('notas').value;

    // Crear nuevo contacto
    const nuevoContacto = {
        nombre,
        telefono,
        correo,
        direccion,
        notas,
        foto: "img/contacto-default.jpg" // Imagen por defecto
    };

    // Agregar al array de contactos
    contactos.push(nuevoContacto);

    // Guardar en localStorage
    localStorage.setItem('contactos', JSON.stringify(contactos));

    // Mensaje de éxito
    alert("Contacto agregado correctamente!");

    // Limpiar formulario
    form.reset();

    // Redirigir a contactos
    window.location.href = "contactos.html";
});

