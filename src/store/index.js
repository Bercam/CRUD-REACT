import { legacy_createStore as createStore } from 'redux';
import { tarefasReducer } from './reducer';

export const store = createStore(tarefasReducer);
