import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { editarTarefa, removerTarefa } from '../store/actions';
import styles from './ListaTarefas.module.css';

export default function ListaTarefas({ tarefas }) {
  if (tarefas.length === 0) {
    return <p className={styles.vazio}>Nenhuma tarefa cadastrada ainda.</p>;
  }

  return (
    <ul className={styles.lista}>
      {tarefas.map((tarefa) => (
        <ItemTarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
}

function ItemTarefa({ tarefa }) {
  const dispatch = useDispatch();
  const [editando, setEditando] = useState(false);
  const [texto, setTexto] = useState(tarefa.texto);

  function salvar(evento) {
    evento.preventDefault();

    const valor = texto.trim();
    if (!valor) return;

    dispatch(editarTarefa(tarefa.id, valor));
    setEditando(false);
  }

  function cancelar() {
    setTexto(tarefa.texto);
    setEditando(false);
  }

  if (editando) {
    return (
      <li className={styles.item}>
        <form className={styles.formEdicao} onSubmit={salvar}>
          <input
            className={styles.campo}
            value={texto}
            onChange={(evento) => setTexto(evento.target.value)}
            autoFocus
          />
          <button className={styles.salvar} type="submit">Salvar</button>
          <button className={styles.cancelar} type="button" onClick={cancelar}>Cancelar</button>
        </form>
      </li>
    );
  }

  return (
    <li className={styles.item}>
      <span className={styles.texto}>{tarefa.texto}</span>
      <div className={styles.acoes}>
        <button className={styles.editar} onClick={() => setEditando(true)}>Editar</button>
        <button className={styles.remover} onClick={() => dispatch(removerTarefa(tarefa.id))}>Remover</button>
      </div>
    </li>
  );
}
