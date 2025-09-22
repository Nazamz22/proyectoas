// Array para guardar los nombres
let amigos = [];

// Función para agregar amigos
function agregarAmigo() {
    // 1. Capturar el valor del input
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    // 2. Validar que no esté vacío
    if (nombre === "") {
        alert("Por favor, inserte un nombre.");
        return;
    }

    // 3. Agregar al array
    amigos.push(nombre);

    // 4. Limpiar el campo de entrada
    input.value = "";

    // 5. Actualizar la lista en pantalla
    actualizarLista();
}

// Función para actualizar la lista de amigos
function actualizarLista() {
    // 1. Obtener el elemento de la lista
    let lista = document.getElementById("listaAmigos");

    // 2. Limpiar la lista existente
    lista.innerHTML = "";

    // 3. Recorrer el arreglo amigos
    for (let i = 0; i < amigos.length; i++) {
        // 4. Crear un nuevo elemento <li>
        let li = document.createElement("li");
        li.textContent = amigos[i];

        // 5. Agregarlo a la lista
        lista.appendChild(li);
    }
}

// Función para sortear un amigo
function sortearAmigo() {
    // 1. Validar que haya amigos en el array
    if (amigos.length === 0) {
        alert("No hay amigos para sortear.");
        return;
    }

    // 2. Generar un índice aleatorio
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);

    // 3. Obtener el nombre sorteado
    let amigoSorteado = amigos[indiceAleatorio];

    // 4. Mostrar el resultado
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 Tu amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}