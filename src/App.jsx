import { useSelector } from 'react-redux';
import FormTarefa from './components/FormTarefa';
import ListaTarefas from './components/ListaTarefas';
import styles from './App.module.css';

export default function App() {
  const tarefas = useSelector((state) => state.tarefas);

  return (
    <div className={styles.container}>
      <header className={styles.cabecalho}>
        <h1 className={styles.titulo}>CRUD de Tarefas</h1>
        <p className={styles.subtitulo}>React + Redux (Flux) + CSS Modules</p>
      </header>

      <FormTarefa />
      <ListaTarefas tarefas={tarefas} />
    </div>
  );
}
