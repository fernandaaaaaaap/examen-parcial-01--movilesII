import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { connect } from 'react-redux';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import axios from 'axios';
import { BASEURL, NOMBRE_ESTUDIANTE, TITULO_PRUEBA } from '../components/config/config';
import { Product, RootStackParamList } from '../models/Product';
import estilos from '../styles/estilos';

type NavProp = NativeStackNavigationProp<RootStackParamList, 'Catalogo'>;

interface Props {
  navigation: NavProp;
  Carrito: { items: any[] };
}

const Catalogo = ({ navigation, Carrito }: Props) => {
  const [productos, setProductos] = useState<Product[]>([]);
  const [categorias, setCategorias] = useState<string[]>(['todos']);
  const [categoriaActiva, setCategoriaActiva] = useState('todos');
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    cargarCategorias();
    cargarProductos(null);
  }, []);

  const cargarCategorias = async () => {
    try {
      const respuesta = await axios.get(`${BASEURL}/products/categories`);
      setCategorias(['todos', ...respuesta.data]);
    } catch (e) {
      console.error('Error al cargar categorías:', e);
    }
  };

  const cargarProductos = async (categoria: string | null) => {
    setCargando(true);
    try {
      const url =
        categoria && categoria !== 'todos'
          ? `${BASEURL}/products/category/${categoria}`
          : `${BASEURL}/products`;
      const respuesta = await axios.get(url);
      setProductos(respuesta.data);
    } catch (e) {
      console.error('Error al cargar productos:', e);
    } finally {
      setCargando(false);
    }
  };

  const alPresionarTab = (cat: string) => {
    setCategoriaActiva(cat);
    cargarProductos(cat === 'todos' ? null : cat);
  };

  const alPresionarProducto = (producto: Product) => {
    navigation.navigate('Producto', { producto });
  };

  const cantidadCarrito = Carrito.items.reduce(
    (suma, item) => suma + item.quantity,
    0,
  );

  const etiquetaCategoria = (cat: string) =>
    cat === 'todos'
      ? 'Todos'
      : cat.charAt(0).toUpperCase() + cat.slice(1);

  const renderEstrellas = (rate: number) => {
    const llenas = Math.round(rate);
    return '★'.repeat(llenas) + '☆'.repeat(5 - llenas);
  };

  const renderProducto = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={estilos.tarjetaProducto}
      activeOpacity={0.78}
      onPress={() => alPresionarProducto(item)}>
      <Image
        source={{ uri: item.image }}
        style={estilos.tarjetaProductoImagen}
        resizeMode="contain"
      />
      <View style={estilos.tarjetaProductoInfo}>
        <Text style={estilos.tarjetaProductoCategoria}>
          {item.category.toUpperCase()}
        </Text>
        <Text style={estilos.tarjetaProductoNombre} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={estilos.tarjetaProductoEstrellas}>
          {renderEstrellas(item.rating.rate)}{' '}
          <Text style={{ color: '#90A4AE', fontSize: 11 }}>
            ({item.rating.count})
          </Text>
        </Text>
        <Text style={estilos.tarjetaProductoPrecio}>
          ${item.price.toFixed(2)}
        </Text>
      </View>
      <View style={estilos.tarjetaProductoFlecha}>
        <Text style={estilos.tarjetaProductoFlechaTexto}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={estilos.contenedor} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#0A3680" />

      {/* ── Encabezado ── */}
      <View style={estilos.encabezado}>
        <View>
          <Text style={estilos.encabezadoTitulo}>Fake Store</Text>
          <Text style={estilos.encabezadoSubtitulo}>Explora nuestros productos</Text>
        </View>
        <TouchableOpacity
          style={estilos.encabezadoBotonCarrito}
          onPress={() => navigation.navigate('Carrito')}>
          <Text style={estilos.encabezadoIconoCarrito}>🛒</Text>
          {cantidadCarrito > 0 && (
            <View style={estilos.encabezadoBadge}>
              <Text style={estilos.encabezadoBadgeTexto}>{cantidadCarrito}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* ── Barra de categorías ── */}
      <View style={estilos.barraCategorias}>
        <Text style={estilos.barraCategoriasLabel}>Categoría:</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={estilos.barraCategoriasTabs}>
          {categorias.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[
                estilos.categoriaTab,
                categoriaActiva === cat && estilos.categoriaTabActiva,
              ]}
              onPress={() => alPresionarTab(cat)}>
              <Text
                style={[
                  estilos.categoriaTabTexto,
                  categoriaActiva === cat && estilos.categoriaTabTextoActivo,
                ]}>
                {etiquetaCategoria(cat)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* ── Lista de productos ── */}
      {cargando ? (
        <ActivityIndicator
          color="#0D47A1"
          size="large"
          style={{ flex: 1 }}
        />
      ) : (
        <FlatList
          data={productos}
          keyExtractor={item => String(item.id)}
          renderItem={renderProducto}
          contentContainerStyle={estilos.listaPadding}
          ItemSeparatorComponent={() => (
            <View style={estilos.separadorLista} />
          )}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* ── Pie de página ── */}
      <View style={estilos.piePagina}>
        <Text style={estilos.piePaginaPrueba}>{TITULO_PRUEBA}</Text>
        <Text style={estilos.piePaginaDesarrollado}>
          Desarrollada por:{' '}
          <Text style={estilos.piePaginaNombre}>{NOMBRE_ESTUDIANTE}</Text>
        </Text>
      </View>
    </SafeAreaView>
  );
};

const mapStateToProps = ({ Carrito }: any) => ({ Carrito });

export default connect(mapStateToProps)(Catalogo);
