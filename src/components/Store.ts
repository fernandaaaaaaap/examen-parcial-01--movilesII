import { combineReducers, legacy_createStore } from 'redux';
import CartReducer from './reducers/CartReducer';

const ConfigurarStore = () => {
  const reducers = combineReducers({ Carrito: CartReducer });
  const store = legacy_createStore(reducers);
  return store;
};

export default ConfigurarStore;
