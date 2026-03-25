const input = document.getElementById("inputTarefa");
const botao = document.getElementById("btnAdicionar");
const lista = document.getElementById("lista");
const botaoTema = document.getElementById("tema");

lista.innerHTML = "";

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "dark") {
  document.body.classList.add("dark");
}

botaoTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const temaAtual = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("tema", temaAtual);
});

function salvarTarefas() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function removerTarefa(index) {
  tarefas.splice(index, 1);
  salvarTarefas();
  atualizarTela();
}

function concluirTarefa(index) {
  tarefas[index].concluida = !tarefas[index].concluida;
  salvarTarefas();
  atualizarTela();
}

function atualizarTela() {
  lista.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    const li = document.createElement("li");

    li.textContent = tarefa.texto;

    if (tarefa.concluida) {
      li.classList.add("concluida");
    }

    const divAcoes = document.createElement("div");
    divAcoes.classList.add("acoes");

    const btnConcluir = document.createElement("button");
    btnConcluir.textContent = "✔";

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "🗑";

    btnConcluir.addEventListener("click", () => concluirTarefa(index));
    btnRemover.addEventListener("click", () => removerTarefa(index));

    divAcoes.appendChild(btnConcluir);
    divAcoes.appendChild(btnRemover);

    li.appendChild(divAcoes);
    lista.appendChild(li);
  });
}

botao.addEventListener("click", () => {
  const texto = input.value.trim();

  if (texto === "") return;

  tarefas.push({
    texto: texto,
    concluida: false
  });

  salvarTarefas();
  atualizarTela();
  input.value = "";
});