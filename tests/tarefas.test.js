import {
  adicionarTarefa,
  concluirTarefa,
} from "../src/tarefas.js";

describe("Sistema de tarefas", () => {

  test("Adicionar tarefa válida", () => {
    const tarefas = [];

    const resultado = adicionarTarefa(
      tarefas,
      "Estudar Jest"
    );

    expect(resultado).toBe(true);
    expect(tarefas.length).toBe(1);
  });

  test("Adicionar tarefa vazia", () => {
    const tarefas = [];

    const resultado = adicionarTarefa(
      tarefas,
      ""
    );

    expect(resultado).toBe(false);
    expect(tarefas.length).toBe(0);
  });

  test("Concluir tarefa", () => {
    const tarefas = [
      {
        texto: "Projeto",
        concluida: false,
      },
    ];

    concluirTarefa(tarefas, 0);

    expect(
      tarefas[0].concluida
    ).toBe(true);
  });

});
