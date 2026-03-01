import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import axios from 'axios';
import NativeLocalStorage from '../../LocalStorage/NativeLocalStorage';
import { BASEURL } from '../components/config/config';
import estilos from '../styles/estilos';

interface LoginProps {
  onLogin: () => void;
}

const Login = ({ onLogin }: LoginProps) => {
  const [usuario, setUsuario] = useState('mor_2314');
  const [contrasena, setContrasena] = useState('83r5^_');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [mostrarContrasena, setMostrarContrasena] = useState(false);

  const handleIngresar = async () => {
    if (!usuario.trim() || !contrasena.trim()) {
      setError('Por favor complete todos los campos.');
      return;
    }
    setCargando(true);
    setError('');
    try {
      const respuesta = await axios.post(`${BASEURL}/auth/login`, {
        username: usuario.trim(),
        password: contrasena,
      });
      const { token } = respuesta.data;
      NativeLocalStorage?.setItem(token, 'token');
      NativeLocalStorage?.setItem(usuario.trim(), 'username');
      onLogin();
    } catch (e) {
      setError('Credenciales incorrectas. Intente de nuevo.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={estilos.loginFondo}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="light-content" backgroundColor="#0A3680" />

      {/* Sección de branding */}
      <View style={estilos.loginSuperior}>
        <Text style={estilos.loginIcono}>🛍️</Text>
        <Text style={estilos.loginTitulo}>Fake Store</Text>
        <Text style={estilos.loginSubtitulo}>Tu tienda virtual de confianza</Text>
      </View>

      {/* Tarjeta con el formulario */}
      <View style={estilos.loginTarjeta}>
        <Text style={estilos.loginEncabezadoTarjeta}>Bienvenido</Text>
        <Text style={estilos.loginDescTarjeta}>
          Ingresa tus credenciales para continuar
        </Text>

        <Text style={estilos.loginEtiqueta}>Usuario</Text>
        <TextInput
          style={estilos.loginCampo}
          placeholder="ej: mor_2314"
          placeholderTextColor="#90A4AE"
          value={usuario}
          onChangeText={text => setUsuario(text)}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
        />

        <Text style={estilos.loginEtiqueta}>Contraseña</Text>
        <View style={estilos.loginFilaContrasena}>
          <TextInput
            style={estilos.loginCampoContrasena}
            placeholder="••••••••"
            placeholderTextColor="#90A4AE"
            value={contrasena}
            onChangeText={text => setContrasena(text)}
            secureTextEntry={!mostrarContrasena}
            returnKeyType="done"
            onSubmitEditing={handleIngresar}
          />
          <TouchableOpacity
            style={estilos.loginBotonOjo}
            onPress={() => setMostrarContrasena(v => !v)}>
            <Text style={estilos.loginTextoOjo}>
              {mostrarContrasena ? '🙈' : '👁️'}
            </Text>
          </TouchableOpacity>
        </View>

        {error !== '' && (
          <View style={estilos.loginCajaError}>
            <Text style={estilos.loginTextoError}>⚠️  {error}</Text>
          </View>
        )}

        {cargando ? (
          <ActivityIndicator color="#FF6F00" size="large" style={{ marginTop: 20 }} />
        ) : (
          <TouchableOpacity
            style={estilos.loginBoton}
            onPress={handleIngresar}
            activeOpacity={0.82}>
            <Text style={estilos.loginTextoBoton}>INICIAR SESIÓN</Text>
          </TouchableOpacity>
        )}

        <Text style={estilos.loginPista}>
          Prueba con:{' '}
          <Text style={estilos.loginPistaResaltada}>mor_2314 / 83r5^_</Text>
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Login;
