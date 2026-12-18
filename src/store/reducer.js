import { ADICIONAR_TAREFA, EDITAR_TAREFA, REMOVER_TAREFA } from './actions';

const estadoInicial = {
  tarefas: [],
};

// O reducer é uma função pura: recebe o estado atual e a ação, e devolve um novo estado.
export function tarefasReducer(state = estadoInicial, action) {
  switch (action.type) {
    case ADICIONAR_TAREFA:
      return {
        ...state,
        tarefas: [...state.tarefas, action.payload],
      };

    case EDITAR_TAREFA:
      return {
        ...state,
        tarefas: state.tarefas.map((tarefa) =>
          tarefa.id === action.payload.id
            ? { ...tarefa, texto: action.payload.texto }
            : tarefa
        ),
      };

    case REMOVER_TAREFA:
      return {
        ...state,
        tarefas: state.tarefas.filter((tarefa) => tarefa.id !== action.payload.id),
      };

    default:
      return state;
  }
}
