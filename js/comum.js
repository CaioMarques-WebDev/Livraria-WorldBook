function criarCard(livro, opcoes = {}) {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.livro = livro.id; // vira data-livro="narnia" no HTML

  // parte de cima: capa + coração
  const superior = document.createElement("div");
  superior.className = "superior";

  const capa = document.createElement("img");
  capa.src = livro.capa;
  capa.alt = "Capa de " + livro.titulo;
  capa.loading = "lazy";

  const coracao = document.createElement("button");
  coracao.type = "button";
  coracao.className = "coracao";
  coracao.append(document.createElement("span")); // o símbolo ♡ / ♥ entra aqui

  superior.append(capa, coracao);

  // parte de baixo: título, data (opcional) e botão de leitura
  const inferior = document.createElement("div");
  inferior.className = "inferior";

  const titulo = document.createElement("h2");
  titulo.textContent = livro.titulo;
  inferior.append(titulo);

  if (opcoes.quando) {
    const data = document.createElement("p");
    data.className = "data-leitura";
    data.textContent = "Lido em " + new Date(opcoes.quando).toLocaleDateString("pt-BR");
    inferior.append(data);
  }

  if (livro.link) {
    const leitura = document.createElement("a");
    leitura.className = "leitura";
    leitura.href = livro.link;
    leitura.textContent = "Ler o livro";
    inferior.append(leitura);
  } else {
    const breve = document.createElement("span");
    breve.className = "leitura em-breve";
    breve.setAttribute("aria-disabled", "true");
    breve.textContent = "Em breve";
    inferior.append(breve);
  }

  card.append(superior, inferior);
  atualizarCoracao(card); // já nasce ♥ ou ♡ conforme o que está salvo
  return card;
}

// Ajusta o coração de UM card conforme o que está no localStorage.
function atualizarCoracao(card) {
  const livro = livroPorId(card.dataset.livro);
  const ativo = Favoritos.tem(card.dataset.livro);
  const botao = card.querySelector(".coracao");

  botao.setAttribute("aria-pressed", String(ativo)); // leitores de tela entendem "ligado/desligado"
  botao.setAttribute("aria-label", (ativo ? "Remover dos favoritos: " : "Adicionar aos favoritos: ") + livro.titulo);
  botao.firstElementChild.textContent = ativo ? "♥" : "♡";
}

function ligarCards(contêiner, aoMudarFavorito) {
  contêiner.addEventListener("click", (evento) => {
    const coracao = evento.target.closest(".coracao");
    if (coracao) {
      const id = coracao.closest(".card").dataset.livro;
      const ficouFavorito = Favoritos.alternar(id);
      mostrarAviso(ficouFavorito ? "Adicionado aos favoritos" : "Removido dos favoritos");
      aoMudarFavorito(id);
      return;
    }

    const leitura = evento.target.closest("a.leitura");
    if (leitura) {
      Historico.registrar(leitura.closest(".card").dataset.livro);
      // não usamos preventDefault: o link continua funcionando normalmente
    }
  });
}

let temporizadorAviso;

function mostrarAviso(texto) {
  let aviso = document.getElementById("aviso");
  if (!aviso) {
    aviso = document.createElement("div");
    aviso.id = "aviso";
    aviso.className = "aviso";
    aviso.setAttribute("role", "status"); // leitores de tela anunciam o texto sozinho
    document.body.append(aviso);
  }
  aviso.textContent = texto;
  aviso.classList.add("visivel");

  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => aviso.classList.remove("visivel"), 2200);
}

function mostrarSaudacao() {
  const rotulo = document.querySelector(".botao-cadastro .rotulo-menu");
  if (!rotulo) return;

  const usuario = Usuario.ler();
  rotulo.textContent = usuario ? "Olá, " + usuario.nome : "Cadastro";
}

// Roda em todas as páginas assim que o HTML estiver pronto.
document.addEventListener("DOMContentLoaded", mostrarSaudacao);
