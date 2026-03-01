import React, { useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import ConfigurarStore from './src/components/Store';
import { cargarCarritoAction } from './src/components/actions/CartAction';
import NativeLocalStorage from './LocalStorage/NativeLocalStorage';
import Navigator from './src/navigation/Navigator';
import Login from './src/views/Login';

const store = ConfigurarStore();

const App = () => {
  const [sesionActiva, setSesionActiva] = useState(false);

  React.useEffect(() => {
    const token = NativeLocalStorage?.getItem('token');
    if (token && token !== 'null' && token.length > 0) {
      const carritoGuardado = NativeLocalStorage?.getItem('cart');
      if (carritoGuardado && carritoGuardado !== 'null' && carritoGuardado !== '[]') {
        try {
          const items = JSON.parse(carritoGuardado);
          store.dispatch(cargarCarritoAction(items));
        } catch (e) {
          console.error('Error al restaurar el carrito:', e);
        }
      }
      setSesionActiva(true);
    }
  }, []);

  if (!sesionActiva) {
    return (
      <View style={{ flex: 1 }}>
        <Login onLogin={() => setSesionActiva(true)} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <Navigator />
      </Provider>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
  },
});

export default App;
