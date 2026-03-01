import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { connect, useDispatch } from 'react-redux';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import NativeLocalStorage from '../../LocalStorage/NativeLocalStorage';
import { CartItem, RootStackParamList } from '../models/Product';
import {
  quitarDelCarritoAction,
  actualizarCantidadAction,
  vaciarCarritoAction,
} from '../components/actions/CartAction';
import estilos from '../styles/estilos';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Carrito'>;

interface Props {
  navigation: NavProp;
  Carrito: { items: CartItem[] };
}

const Carrito = ({ navigation, Carrito: estadoCarrito }: Props) => {
  const dispatch = useDispatch();
  const { items } = estadoCarrito;

  const granTotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const totalItems = items.reduce((suma, item) => suma + item.quantity, 0);

  useEffect(() => {
    NativeLocalStorage?.setItem(JSON.stringify(items), 'cart');
  }, [items]);

  const alQuitarItem = (id: number) => {
    Alert.alert('Eliminar producto', '¿Deseas quitar este artículo?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => dispatch(quitarDelCarritoAction(id)),
      },
    ]);
  };

  const alActualizarCantidad = (id: number, cantidad: number) => {
    dispatch(actualizarCantidadAction(id, cantidad));
  };

  const alCancelarCompra = () => {
    Alert.alert(
      'Cancelar Compra',
      'Se eliminarán todos los productos del carrito. ¿Está seguro?',
      [
        { text: 'No, volver', style: 'cancel' },
        {
          text: 'Sí, cancelar',
          style: 'destructive',
          onPress: () => {
            dispatch(vaciarCarritoAction());
            NativeLocalStorage?.setItem('[]', 'cart');
            navigation.goBack();
          },
        },
      ],
    );
  };

  const alPagar = () => {
    if (items.length === 0) {
      Alert.alert('Carrito vacío', 'No hay productos para pagar.');
      return;
    }
    Alert.alert(
      'Confirmar Pago',
      `${totalItems} producto(s)\nTotal: $${granTotal.toFixed(2)}\n\n¿Desea confirmar la compra?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar  ✓',
          onPress: () => {
            dispatch(vaciarCarritoAction());
            NativeLocalStorage?.setItem('[]', 'cart');
            Alert.alert(
              '¡Compra Exitosa! 🎉',
              '¡Gracias por su compra!',
              [{ text: 'OK', onPress: () => navigation.goBack() }],
            );
          },
        },
      ],
    );
  };

  const renderItem = ({ item, index }: { item: CartItem; index: number }) => (
    <View style={estilos.carritoFila}>
      <Text style={estilos.carritoFilaNumero}>{index + 1}</Text>
      <Image
        source={{ uri: item.image }}
        style={estilos.carritoFilaImagen}
        resizeMode="contain"
      />
      <View style={estilos.carritoFilaCentro}>
        <Text style={estilos.carritoFilaNombre} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={estilos.carritoFilaPrecioUnit}>
          Precio unit.: ${item.price.toFixed(2)}
        </Text>
        {/* Controles de cantidad */}
        <View style={estilos.carritoFilaCantidadFila}>
          <TouchableOpacity
            style={estilos.carritoBotonCantidad}
            onPress={() => alActualizarCantidad(item.id, item.quantity - 1)}>
            <Text style={estilos.carritoBotonCantidadTexto}>−</Text>
          </TouchableOpacity>
          <Text style={estilos.carritoValorCantidad}>{item.quantity}</Text>
          <TouchableOpacity
            style={estilos.carritoBotonCantidad}
            onPress={() => alActualizarCantidad(item.id, item.quantity + 1)}>
            <Text style={estilos.carritoBotonCantidadTexto}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={estilos.carritoFilaDerecha}>
        <Text style={estilos.carritoFilaSubtotal}>
          ${(item.price * item.quantity).toFixed(2)}
        </Text>
        <TouchableOpacity
          style={estilos.carritoBotonEliminar}
          onPress={() => alQuitarItem(item.id)}>
          <Text style={estilos.carritoBotonEliminarTexto}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={estilos.contenedor} edges={['top', 'bottom']}>
      <StatusBar barStyle="light-content" backgroundColor="#0A3680" />

      {/* ── Encabezado ── */}
      <View style={estilos.carritoEncabezado}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={estilos.carritoTextoVolver}>‹  Volver</Text>
        </TouchableOpacity>
        <Text style={estilos.carritoTituloEncabezado}>Carrito de Compras</Text>
        <Text style={estilos.carritoConteoItems}>{totalItems} ítem(s)</Text>
      </View>

      {items.length === 0 ? (
        /* ── Carrito vacío ── */
        <View style={estilos.carritoVacioContenedor}>
          <Text style={estilos.carritoVacioIcono}>🛒</Text>
          <Text style={estilos.carritoVacioTitulo}>Tu carrito está vacío</Text>
          <Text style={estilos.carritoVacioSubtitulo}>
            Agrega productos desde el catálogo
          </Text>
          <TouchableOpacity
            style={estilos.carritoBotonExplorar}
            onPress={() => navigation.goBack()}>
            <Text style={estilos.carritoBotonExplorarTexto}>Ir al catálogo</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {/* ── Cabecera de tabla ── */}
          <View style={estilos.carritoEncabezadoTabla}>
            <Text style={[estilos.carritoEncabezadoTablaTexto, { width: 28 }]}>
              #
            </Text>
            <Text style={[estilos.carritoEncabezadoTablaTexto, { flex: 1 }]}>
              Producto / Cant.
            </Text>
            <Text
              style={[
                estilos.carritoEncabezadoTablaTexto,
                { width: 70, textAlign: 'right' },
              ]}>
              Subtotal
            </Text>
          </View>

          {/* ── Lista de ítems ── */}
          <FlatList
            data={items}
            keyExtractor={item => String(item.id)}
            renderItem={renderItem}
            showsVerticalScrollIndicator={false}
          />

          {/* ── Resumen de totales ── */}
          <View style={estilos.carritoResumenCaja}>
            <View style={estilos.carritoResumenFila}>
              <Text style={estilos.carritoResumenEtiqueta}>
                Subtotal ({totalItems} artículo{totalItems !== 1 ? 's' : ''})
              </Text>
              <Text style={estilos.carritoResumenValor}>
                ${granTotal.toFixed(2)}
              </Text>
            </View>
            <View style={estilos.carritoResumenFila}>
              <Text style={estilos.carritoResumenEtiqueta}>Costo de envío</Text>
              <Text style={[estilos.carritoResumenValor, { color: '#2E7D32' }]}>
                GRATIS
              </Text>
            </View>
            <View style={estilos.carritoTotalFila}>
              <Text style={estilos.carritoTotalEtiqueta}>Gran Total</Text>
              <Text style={estilos.carritoTotalValor}>
                ${granTotal.toFixed(2)}
              </Text>
            </View>
          </View>

          {/* ── Botones de acción ── */}
          <View style={estilos.carritoAcciones}>
            <TouchableOpacity
              style={estilos.carritoBotonCancelar}
              onPress={alCancelarCompra}>
              <Text style={estilos.carritoBotonCancelarTexto}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={estilos.carritoBotonPagar}
              onPress={alPagar}>
              <Text style={estilos.carritoBotonPagarTexto}>Proceder al Pago</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
};

const mapStateToProps = ({ Carrito }: any) => ({ Carrito });

export default connect(mapStateToProps)(Carrito);
