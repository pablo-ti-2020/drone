// Pega o elemento do drone
const drone = document.getElementById("drone");

// Posição inicial do drone
let x = 60; // esquerda
let y = 60; // topo

// A quantidade que o drone se move por clique
const passo = 20;

// Botões
document.getElementById("btnCima").addEventListener("click", () => {
  y -= passo;
  atualizarPosicao();
});

document.getElementById("btnBaixo").addEventListener("click", () => {
  y += passo;
  atualizarPosicao();
});

document.getElementById("btnEsquerda").addEventListener("click", () => {
  x -= passo;
  atualizarPosicao();
});

document.getElementById("btnDireita").addEventListener("click", () => {
  x += passo;
  atualizarPosicao();
});

function atualizarPosicao() {
  // Atualiza valores na tela
  drone.style.left = x + "px";
  drone.style.top = y + "px";
}
