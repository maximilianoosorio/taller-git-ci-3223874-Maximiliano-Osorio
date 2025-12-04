function suma(a, b) {
  return a + b;
}

console.log("App lista");

// Nueva función solicitada
function agregarItem(texto) {
  const lista = document.getElementById("lista");
  const li = document.createElement("li");
  li.textContent = texto;
  lista.appendChild(li);
}

// Evento para el botón
document.getElementById("btnAgregar").addEventListener("click", () => {
  agregarItem("Nuevo ítem");
});

console.log("Botón listo para agregar elementos");S