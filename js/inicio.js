/* =====================================================================
   inicio.js — página inicial: desenha o catálogo, liga os corações e
   faz a busca.
   ===================================================================== */

// 1) Desenhar os cards, cada um na sua coluna.
const colunas = document.querySelectorAll(".coluna");

CATALOGO.forEach((livro) => {
  colunas[livro.coluna - 1].append(criarCard(livro));
});

// 2) Cliques: coração e "Ler o livro". Quando um favorito muda, só é preciso
//    atualizar o coração daquele livro.
ligarCards(document.querySelector("main"), (id) => {
  const card = document.querySelector('.card[data-livro="' + id + '"]');
  atualizarCoracao(card);
});

// 3) Busca em tempo real.
const campoBusca = document.getElementById("busca");
const semResultados = document.getElementById("sem-resultados");
let temporizadorBusca;

// Tira acentos e maiúsculas: "Nárnia" e "narnia" passam a ser iguais.
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function filtrar() {
  const termo = normalizar(campoBusca.value);
  let visiveis = 0;

  document.querySelectorAll(".card").forEach((card) => {
    const titulo = normalizar(livroPorId(card.dataset.livro).titulo);
    const combina = titulo.includes(termo);
    card.hidden = !combina; // o atributo hidden esconde o card (veja [hidden] no CSS)
    if (combina) visiveis++;
  });

  semResultados.hidden = visiveis > 0;
}

// "Debounce": espera 200 ms depois da última tecla para filtrar,
// em vez de filtrar a cada letra digitada.
campoBusca.addEventListener("input", () => {
  clearTimeout(temporizadorBusca);
  temporizadorBusca = setTimeout(filtrar, 200);
});

// 4) Se os favoritos mudarem em OUTRA aba aberta do site, atualiza os corações aqui.
window.addEventListener("storage", () => {
  document.querySelectorAll(".card").forEach(atualizarCoracao);
});
