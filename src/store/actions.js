// Actions: cada ação é um objeto simples que descreve o que aconteceu.
// Este é o padrão Flux: action -> dispatch -> reducer -> store -> view.

export const ADICIONAR_TAREFA = 'ADICIONAR_TAREFA';
export const EDITAR_TAREFA = 'EDITAR_TAREFA';
export const REMOVER_TAREFA = 'REMOVER_TAREFA';

export const adicionarTarefa = (texto) => ({
  type: ADICIONAR_TAREFA,
  payload: { id: crypto.randomUUID(), texto },
});

export const editarTarefa = (id, texto) => ({
  type: EDITAR_TAREFA,
  payload: { id, texto },
});

export const removerTarefa = (id) => ({
  type: REMOVER_TAREFA,
  payload: { id },
});
