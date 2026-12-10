/* =====================================================================
   armazenamento.js — tudo que mexe no localStorage fica aqui.

   O resto do site NUNCA chama localStorage direto: usa Favoritos,
   Historico e Usuario. Assim, se um dia você trocar o localStorage por um
   servidor, só este arquivo precisa mudar.
   ===================================================================== */

// ---------- camada de baixo: ler e gravar de forma segura ----------

const Armazenamento = {
  // Lê uma chave e converte de texto para o formato original.
  // Se a chave não existir ou o texto estiver corrompido, devolve "padrao".
  ler(chave, padrao) {
    try {
      const texto = localStorage.getItem(chave);
      return texto === null ? padrao : JSON.parse(texto);
    } catch (erro) {
      return padrao;
    }
  },

  // Converte para texto (JSON) e grava. Devolve false se falhar
  // (armazenamento cheio, bloqueado pelo navegador, etc.).
  salvar(chave, valor) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
      return true;
    } catch (erro) {
      return false;
    }
  },

  remover(chave) {
    try {
      localStorage.removeItem(chave);
    } catch (erro) {
      /* sem ação */
    }
  },
};

// O prefixo evita misturar com dados de outros sites que rodem no mesmo endereço.
const CHAVES = {
  favoritos: "worldbook:favoritos",
  historico: "worldbook:historico",
  usuario: "worldbook:usuario",
};

// ---------- favoritos: lista de ids, ex.: ["narnia", "moby-dick"] ----------

const Favoritos = {
  listar() {
    return Armazenamento.ler(CHAVES.favoritos, []);
  },

  tem(id) {
    return this.listar().includes(id);
  },

  // Liga ou desliga. Devolve true se o livro ficou favoritado.
  alternar(id) {
    let lista = this.listar();
    const jaEra = lista.includes(id);

    if (jaEra) {
      lista = lista.filter((item) => item !== id); // tira
    } else {
      lista.push(id); // coloca
    }

    Armazenamento.salvar(CHAVES.favoritos, lista);
    return !jaEra;
  },

  limpar() {
    Armazenamento.remover(CHAVES.favoritos);
  },
};

// ---------- histórico: [{ id: "narnia", quando: "2026-12-02T10:30:00.000Z" }, ...] ----------

const Historico = {
  limite: 20, // guarda só os 20 mais recentes, para a lista não crescer sem fim

  listar() {
    return Armazenamento.ler(CHAVES.historico, []);
  },

  registrar(id) {
    // tira o livro se já estava na lista (para ele subir para o topo)...
    const lista = this.listar().filter((item) => item.id !== id);
    // ...e coloca no começo com a data e hora atuais
    lista.unshift({ id: id, quando: new Date().toISOString() });
    Armazenamento.salvar(CHAVES.historico, lista.slice(0, this.limite));
  },

  limpar() {
    Armazenamento.remover(CHAVES.historico);
  },
};

// ---------- usuário ----------
// Guardamos SÓ o nome. Telefone, e-mail e data de nascimento ficariam legíveis
// por qualquer pessoa no navegador (F12), então não devem ir para o localStorage.

const Usuario = {
  ler() {
    return Armazenamento.ler(CHAVES.usuario, null);
  },

  salvar(dados) {
    Armazenamento.salvar(CHAVES.usuario, { nome: dados.nome, sobrenome: dados.sobrenome });
  },

  sair() {
    Armazenamento.remover(CHAVES.usuario);
  },
};
