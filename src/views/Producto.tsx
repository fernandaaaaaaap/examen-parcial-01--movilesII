import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../models/Product';
import { agregarAlCarritoAction } from '../components/actions/CartAction';
import estilos from '../styles/estilos';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Producto'>;
type RoutePropType = RouteProp<RootStackParamList, 'Producto'>;

interface Props {
  navigation: NavProp;
  route: RoutePropType;
}

const Producto = ({ navigation, route }: Props) => {
  const { producto } = route.params;
  const dispatch = useDispatch();

  const estrellasLlenas = Math.round(producto.rating.rate);
  const estrellas =
    '★'.repeat(estrellasLlenas) + '☆'.repeat(5 - estrellasLlenas);

  const alAgregarAlCarrito = () => {
    dispatch(agregarAlCarritoAction(producto));
    Alert.alert(
      '¡Añadido al carrito! 🛒',
      `"${producto.title.slice(0, 45)}..." fue agregado exitosamente.`,
      [
        { text: 'Seguir comprando', style: 'cancel' },
        {
          text: 'Ver carrito',
          onPress: () => navigation.navigate('Carrito'),
        },
      ],
    );
  };

  return (
    <SafeAreaView style={estilos.contenedor} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ECEFF1" />

      {/* ── Barra superior ── */}
      <View style={estilos.detalleBarraSuperior}>
        <TouchableOpacity
          style={estilos.detalleBotonVolver}
          onPress={() => navigation.goBack()}>
          <Text style={estilos.detalleTextoVolver}>‹  Volver</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={estilos.detalleBotonCarritoHeader}
          onPress={() => navigation.navigate('Carrito')}>
          <Text style={estilos.detalleBotonCarritoTexto}>🛒</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ── Imagen del producto ── */}
        <View style={estilos.detalleCajaImagen}>
          <Image
            source={{ uri: producto.image }}
            style={estilos.detalleImagen}
            resizeMode="contain"
          />
          <View style={estilos.detallePillCategoria}>
            <Text style={estilos.detallePillCategoriaTexto}>
              {producto.category}
            </Text>
          </View>
        </View>

        {/* ── Tarjeta de información ── */}
        <View style={[estilos.detalleTarjetaInfo, estilos.detallePadding]}>
          <Text style={estilos.detalleTitulo}>{producto.title}</Text>

          <View style={estilos.detalleFilaRating}>
            <Text style={estilos.detalleEstrellas}>{estrellas}</Text>
            <Text style={estilos.detalleTextoRating}>
              {producto.rating.rate.toFixed(1)} de 5  ·  {producto.rating.count} reseñas
            </Text>
          </View>

          <View style={estilos.detalleDivisor} />

          <Text style={estilos.detalleEtiquetaSeccion}>
            Descripción del Producto
          </Text>
          <Text style={estilos.detalleDescripcion}>{producto.description}</Text>
        </View>
      </ScrollView>

      {/* ── Barra inferior con precio y botón ── */}
      <View style={estilos.detalleBotoneraInferior}>
        <View>
          <Text style={estilos.detalleEtiquetaPrecio}>Precio unitario</Text>
          <Text style={estilos.detallePrecio}>${producto.price.toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          style={estilos.detalleBotonAgregar}
          onPress={alAgregarAlCarrito}
          activeOpacity={0.82}>
          <Text style={estilos.detalleBotonAgregarTexto}>
            Agregar al carrito  🛒
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Producto;
