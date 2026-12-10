/* =====================================================================
   cadastro.js — página de cadastro: máscara de telefone, validação extra
   e gravação do nome.
   ===================================================================== */

const formulario = document.getElementById("form-cadastro");
const campoNome = document.getElementById("nome");
const campoSobrenome = document.getElementById("sobrenome");
const campoNascimento = document.getElementById("data");
const campoTelefone = document.getElementById("telefone");

// Não deixa escolher uma data de nascimento no futuro.
campoNascimento.max = new Date().toISOString().slice(0, 10);

// Se a pessoa já se cadastrou antes, preenche o que sabemos.
const usuario = Usuario.ler();
if (usuario) {
  campoNome.value = usuario.nome;
  campoSobrenome.value = usuario.sobrenome;
}

// Máscara: vai formatando "11911111111" como "(11) 91111-1111" enquanto digita.
function formatarTelefone(valor) {
  const digitos = valor.replace(/\D/g, "").slice(0, 11);
  if (digitos.length === 0) return "";
  if (digitos.length <= 2) return "(" + digitos;
  if (digitos.length <= 6) return "(" + digitos.slice(0, 2) + ") " + digitos.slice(2);
  if (digitos.length <= 10) return "(" + digitos.slice(0, 2) + ") " + digitos.slice(2, 6) + "-" + digitos.slice(6);
  return "(" + digitos.slice(0, 2) + ") " + digitos.slice(2, 7) + "-" + digitos.slice(7);
}

campoTelefone.addEventListener("input", () => {
  campoTelefone.value = formatarTelefone(campoTelefone.value);
});

// Mensagem de erro em português para o telefone (a padrão do navegador é genérica).
campoTelefone.addEventListener("invalid", () => {
  campoTelefone.setCustomValidity("Digite o telefone com DDD, por exemplo: (11) 91111-1111");
});
campoTelefone.addEventListener("input", () => campoTelefone.setCustomValidity(""));

// O evento "submit" só dispara DEPOIS que o navegador validou os campos
// (required, type="email", pattern...). Aqui só chegam dados válidos.
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // não deixa o formulário recarregar a página

  Usuario.salvar({
    nome: campoNome.value.trim(),
    sobrenome: campoSobrenome.value.trim(),
  });

  mostrarSaudacao();
  mostrarAviso("Cadastro feito! Levando você ao início...");
  setTimeout(() => {
    location.href = "inicio.html";
  }, 900);
});
