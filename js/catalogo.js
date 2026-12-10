/* =====================================================================
   catalogo.js — a "lista oficial" de livros do WorldBook.

   Em vez de repetir os livros em cada página, eles ficam num só lugar.
   As páginas Início e Biblioteca desenham os cards a partir desta lista.

   Para adicionar um livro, basta acrescentar uma linha aqui.
     id     -> nome único, sem espaços (é o que o localStorage guarda)
     capa   -> caminho da imagem
     link   -> página de leitura (ou null se ainda não existe)
     coluna -> 1, 2 ou 3: em qual coluna da página Início o card aparece
   ===================================================================== */

const CATALOGO = [
  // coluna 1
  { id: "harry-potter-1", titulo: "Harry Potter e a Pedra Filosofal",        capa: "imagens/harry potter 1.webp", link:"livros/Harry-Potter-a-Colecao-Completa/harry_potter_1.html", coluna: 1 },
  { id: "harry-potter-2", titulo: "Harry Potter e a Câmara Secreta",         capa: "imagens/harry potter 2.avif", link:"livros/Harry-Potter-a-Colecao-Completa/harry_potter_2.html", coluna: 2 },
  { id: "harry-potter-3", titulo: "Harry Potter e o Prisioneiro de Azkaban", capa: "imagens/harry potter 3.avif", link:"livros/Harry-Potter-a-Colecao-Completa/harry_potter_3.html", coluna: 3 },
  { id: "harry-potter-4", titulo: "Harry Potter e o Cálice de Fogo",         capa: "imagens/harry potter 4.jpg",  link:"livros/Harry-Potter-a-Colecao-Completa/harry_potter_4.html", coluna: 1 },
  { id: "harry-potter-5", titulo: "Harry Potter e a Ordem da Fênix",         capa: "imagens/harry potter 5.jpg",  link:"livros/Harry-Potter-a-Colecao-Completa/harry_potter_5.html", coluna: 2 },
  { id: "harry-potter-6", titulo: "Harry Potter e o Enigma do Príncipe",     capa: "imagens/harry potter 6.jpg",  link:"livros/Harry-Potter-a-Colecao-Completa/harry_potter_6.html", coluna: 3 },
  { id: "harry-potter-7", titulo: "Harry Potter e as Relíquias da Morte",    capa: "imagens/harry potter 7.jpg",  link:"livros/Harry-Potter-a-Colecao-Completa/harry_potter_7.html", coluna: 1 },

  // coluna 2
  { id: "narnia",               titulo: "As Crônicas de Nárnia",   capa: "imagens/as cronicas de narnia.jpg",  link: null, coluna: 2 },
  { id: "diario-de-um-banana",  titulo: "O Diário de um Banana",   capa: "imagens/diario de um banana.jpg",    link: null, coluna: 3 },
  { id: "lovecraft",            titulo: "H.P. Lovecraft",          capa: "imagens/H.P lovecraft.jpg",          link: null, coluna: 1 },
  { id: "it-a-coisa",           titulo: "IT: A Coisa",             capa: "imagens/It a coisa.webp",            link: null, coluna: 2 },
  { id: "moby-dick",            titulo: "Moby Dick",               capa: "imagens/mobidick.webp",              link: null, coluna: 3 },
  { id: "diario-de-anne-frank", titulo: "O Diário de Anne Frank",  capa: "imagens/O diario de anne frank.jpg", link: null, coluna: 1 },
  { id: "menino-maluquinho",    titulo: "O Menino Maluquinho",     capa: "imagens/o menini maluquinho.jpg",    link: null, coluna: 2 },

  // coluna 3
  { id: "pequeno-principe", titulo: "O Pequeno Príncipe", capa: "imagens/o pequeno principe.jpg", link: null, coluna: 3 },
  { id: "sherlock-holmes",  titulo: "Sherlock Holmes",    capa: "imagens/sherlock homes.jpg",     link: null, coluna: 1 },
  { id: "percy-jackson-1", titulo: "Percy Jackson: O Ladrão de Raios",       capa: "imagens/percy jackson 1.jpg", coluna: 2,
    link: "livros/Percy Jackson e o Ladrão de raios/O Ladrão de Raios.html" },
  { id: "percy-jackson-2", titulo: "Percy Jackson: O Mar de Monstros",       capa: "imagens/percy jackson 2.jpg", coluna: 3,
    link: "livros/Percy Jackson e o Mar de Monstros/O Mar de Monstros.html" },
  { id: "percy-jackson-3", titulo: "Percy Jackson: A Maldição do Titã",      capa: "imagens/percy jackson 3.jpg", coluna: 1,
    link: "livros/Percy Jackson e a Maldição do Titã/A Maldição do Titã.html" },
  { id: "percy-jackson-4", titulo: "Percy Jackson: A Batalha do Labirinto",  capa: "imagens/percy jackson 4.jpg", coluna: 2,
    link: "livros/Pecy Jackson e a Batalha do Labirinto/A Batalha do Labirinto.html" },
  { id: "percy-jackson-5", titulo: "Percy Jackson: O Último Olimpiano",      capa: "imagens/percy jackson 5.jpg", coluna: 3,
    link: "livros/Percy Jackson e o Último Olimpiano/O Último Olimpiano.html" },
];

// Procura um livro pelo id. Devolve o objeto ou undefined.
function livroPorId(id) {
  return CATALOGO.find((livro) => livro.id === id);
}
