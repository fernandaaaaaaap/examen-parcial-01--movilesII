import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../models/Product';
import Catalogo from '../views/Catalogo';
import Producto from '../views/Producto';
import Carrito from '../views/Carrito';

const Stack = createNativeStackNavigator<RootStackParamList>();

const Navigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Catalogo" component={Catalogo} />
        <Stack.Screen name="Producto" component={Producto} />
        <Stack.Screen name="Carrito" component={Carrito} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigator;
