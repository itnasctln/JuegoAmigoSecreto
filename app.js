
const amigos = [];


const inputAmigo = document.getElementById("amigo");
const listaAmigos = document.getElementById("listaAmigos");
const resultado = document.getElementById("resultado");


function agregarAmigo() {
  const nombreAmigo = inputAmigo.value.trim();

  if (!nombreAmigo) {
    alert("⚠️ Por favor, inserte un nombre.");
    return;
  }

  if (amigos.includes(nombreAmigo)) {
    alert("⚠️ Ese nombre ya fue agregado.");
    return;
  }

  amigos.push(nombreAmigo);
  inputAmigo.value = "";
  mostrarListaAmigos();
}


function mostrarListaAmigos() {
  listaAmigos.innerHTML = "";

  amigos.forEach((amigo) => {
    const li = document.createElement("li");
    li.textContent = amigo;
    listaAmigos.appendChild(li);
  });
}


function sortearAmigo() {
  if (amigos.length === 0) {
    alert("⚠️ Por favor, inserte un nombre antes de sortear.");
    return;
  }

  const indice = Math.floor(Math.random() * amigos.length);
  resultado.textContent = `🎉 El amigo secreto es: ${amigos[indice]} 🎉`;
}
