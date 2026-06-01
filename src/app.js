import {
  adicionarTarefa,
  concluirTarefa,
} from "./tarefas.js";

const tarefaInput = document.getElementById("tarefaInput");
const adicionarBtn = document.getElementById("adicionarBtn");
const listaTarefas = document.getElementById("listaTarefas");
const contador = document.getElementById("contador");

const tarefas = [];

function renderizar() {
  listaTarefas.innerHTML = "";

  tarefas.forEach((tarefa, index) => {
    const li = document.createElement("li");

    if (tarefa.concluida) {
      li.classList.add("concluida");
    }

    li.innerHTML = `
      <span>${tarefa.texto}</span>
      <button data-index="${index}">
        Concluir
      </button>
    `;

    const botao = li.querySelector("button");

    botao.addEventListener("click", () => {
      concluirTarefa(tarefas, index);
      renderizar();
    });

    listaTarefas.appendChild(li);
  });

  contador.textContent = `Tarefas: ${tarefas.length}`;
}

adicionarBtn.addEventListener("click", () => {
  const sucesso = adicionarTarefa(
    tarefas,
    tarefaInput.value
  );

  if (sucesso) {
    tarefaInput.value = "";
    renderizar();
  }
});
