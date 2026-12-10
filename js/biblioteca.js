/* =====================================================================
   biblioteca.js — página da Biblioteca: monta o Histórico e os Favoritos
   a partir do que está salvo no localStorage.
   ===================================================================== */

const listaHistorico = document.getElementById("lista-historico");
const listaFavoritos = document.getElementById("lista-favoritos");
const vazioHistorico = document.getElementById("vazio-historico");
const vazioFavoritos = document.getElementById("vazio-favoritos");
const botaoLimparHistorico = document.getElementById("limpar-historico");

// Redesenha as duas prateleiras do zero, lendo o localStorage de novo.
// É simples e seguro: sempre que algo muda, chamamos esta função.
function renderizar() {
  // histórico: cada item guarda o id e quando foi lido; o resto vem do catálogo
  const historico = Historico.listar()
    .map((item) => ({ livro: livroPorId(item.id), quando: item.quando }))
    .filter((item) => item.livro); // ignora ids que não existem mais no catálogo

  listaHistorico.replaceChildren(
    ...historico.map((item) => criarCard(item.livro, { quando: item.quando }))
  );
  vazioHistorico.hidden = historico.length > 0;
  botaoLimparHistorico.hidden = historico.length === 0;

  // favoritos: só ids salvos -> viram livros do catálogo
  const favoritos = Favoritos.listar().map(livroPorId).filter(Boolean);

  listaFavoritos.replaceChildren(...favoritos.map((livro) => criarCard(livro)));
  vazioFavoritos.hidden = favoritos.length > 0;
}

// Ao (des)favoritar, redesenha tudo: o card some da prateleira de favoritos
// e o coração do mesmo livro no histórico também é atualizado.
ligarCards(document.querySelector("main"), renderizar);

botaoLimparHistorico.addEventListener("click", () => {
  if (confirm("Apagar todo o histórico de leitura?")) {
    Historico.limpar();
    renderizar();
    mostrarAviso("Histórico apagado");
  }
});

document.getElementById("apagar-dados").addEventListener("click", () => {
  if (confirm("Apagar favoritos, histórico e cadastro deste navegador?")) {
    Favoritos.limpar();
    Historico.limpar();
    Usuario.sair();
    renderizar();
    mostrarSaudacao(); // o menu volta a mostrar "Cadastro"
    mostrarAviso("Seus dados foram apagados");
  }
});

// Se algo mudar em outra aba aberta do site, esta página se atualiza sozinha.
window.addEventListener("storage", renderizar);

renderizar();
