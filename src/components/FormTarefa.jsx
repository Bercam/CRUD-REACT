import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { adicionarTarefa } from '../store/actions';
import styles from './FormTarefa.module.css';

export default function FormTarefa() {
  const [texto, setTexto] = useState('');
  const dispatch = useDispatch();

  function enviar(evento) {
    evento.preventDefault();

    const valor = texto.trim();
    if (!valor) return;

    dispatch(adicionarTarefa(valor));
    setTexto('');
  }

  return (
    <form className={styles.form} onSubmit={enviar}>
      <input
        className={styles.campo}
        type="text"
        placeholder="Digite uma tarefa..."
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
      />
      <button className={styles.botao} type="submit">
        Adicionar
      </button>
    </form>
  );
}
