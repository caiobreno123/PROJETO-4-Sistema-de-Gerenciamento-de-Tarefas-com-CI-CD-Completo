export function adicionarTarefa(lista, texto) {
  if (!texto || texto.trim() === "") {
    return false;
  }

  lista.push({
    texto,
    concluida: false,
  });

  return true;
}

export function concluirTarefa(lista, index) {
  if (!lista[index]) {
    return false;
  }

  lista[index].concluida = true;

  return true;
}
