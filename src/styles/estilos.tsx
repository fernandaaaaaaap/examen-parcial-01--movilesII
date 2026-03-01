import { Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

// ─── Paleta de colores ────────────────────────────────────────────────────────
const azul_oscuro  = '#0D47A1';
const azul_medio   = '#1565C0';
const azul_claro   = '#E3F2FD';
const ambar        = '#FF6F00';
const ambar_suave  = '#FFB300';
const blanco       = '#FFFFFF';
const gris_fondo   = '#ECEFF1';
const gris_borde   = '#B0BEC5';
const gris_texto   = '#546E7A';
const texto_oscuro = '#1A237E';
const verde        = '#2E7D32';
const rojo         = '#B71C1C';

// ─── Estilos ──────────────────────────────────────────────────────────────────
const estilos = StyleSheet.create({

  // ── Contenedor base ──
  contenedor: {
    flex: 1,
    backgroundColor: gris_fondo,
  },

  // ── Pantalla de Login ──
  loginFondo: {
    flex: 1,
    backgroundColor: azul_oscuro,
  },
  loginSuperior: {
    flex: 0.4,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 30,
  },
  loginIcono: {
    fontSize: 68,
    marginBottom: 10,
  },
  loginTitulo: {
    fontSize: 34,
    fontWeight: '900',
    color: blanco,
    letterSpacing: 1.5,
  },
  loginSubtitulo: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.65)',
    marginTop: 5,
  },
  loginTarjeta: {
    flex: 0.6,
    backgroundColor: blanco,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    paddingHorizontal: 26,
    paddingTop: 28,
    paddingBottom: 20,
    elevation: 14,
  },
  loginEncabezadoTarjeta: {
    fontSize: 22,
    fontWeight: '800',
    color: texto_oscuro,
    marginBottom: 4,
  },
  loginDescTarjeta: {
    fontSize: 13,
    color: gris_texto,
    marginBottom: 22,
  },
  loginEtiqueta: {
    fontSize: 11,
    fontWeight: '700',
    color: texto_oscuro,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  loginCampo: {
    borderWidth: 1.5,
    borderColor: gris_borde,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: texto_oscuro,
    backgroundColor: azul_claro,
    marginBottom: 14,
  },
  loginFilaContrasena: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  loginCampoContrasena: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: gris_borde,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: texto_oscuro,
    backgroundColor: azul_claro,
  },
  loginBotonOjo: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  loginTextoOjo: {
    fontSize: 20,
  },
  loginCajaError: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 4,
    borderLeftColor: rojo,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 12,
  },
  loginTextoError: {
    color: rojo,
    fontSize: 13,
  },
  loginBoton: {
    backgroundColor: ambar,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 6,
    elevation: 5,
  },
  loginTextoBoton: {
    color: blanco,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  loginPista: {
    textAlign: 'center',
    marginTop: 14,
    fontSize: 12,
    color: gris_texto,
  },
  loginPistaResaltada: {
    fontWeight: '700',
    color: azul_oscuro,
  },

  // ── Encabezado general ──
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: azul_oscuro,
    paddingHorizontal: 18,
    paddingVertical: 14,
    elevation: 6,
  },
  encabezadoTitulo: {
    fontSize: 22,
    fontWeight: '900',
    color: blanco,
    letterSpacing: 0.5,
  },
  encabezadoSubtitulo: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 2,
  },
  encabezadoBotonCarrito: {
    padding: 6,
    position: 'relative',
  },
  encabezadoIconoCarrito: {
    fontSize: 28,
  },
  encabezadoBadge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: ambar,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 3,
  },
  encabezadoBadgeTexto: {
    color: blanco,
    fontSize: 10,
    fontWeight: '800',
  },

  // ── Barra de categorías (tabs con subrayado) ──
  barraCategorias: {
    backgroundColor: blanco,
    paddingTop: 10,
    paddingBottom: 2,
    borderBottomWidth: 1,
    borderColor: gris_borde,
    elevation: 2,
  },
  barraCategoriasLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: gris_texto,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  barraCategoriasTabs: {
    paddingHorizontal: 12,
    paddingBottom: 4,
  },
  categoriaTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 4,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  categoriaTabActiva: {
    borderBottomColor: azul_oscuro,
  },
  categoriaTabTexto: {
    fontSize: 13,
    color: gris_texto,
    fontWeight: '500',
  },
  categoriaTabTextoActivo: {
    color: azul_oscuro,
    fontWeight: '800',
  },

  // ── Tarjeta de producto (lista horizontal) ──
  tarjetaProducto: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: blanco,
    borderRadius: 14,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  tarjetaProductoImagen: {
    width: 90,
    height: 90,
    borderRadius: 10,
    backgroundColor: azul_claro,
  },
  tarjetaProductoInfo: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  tarjetaProductoCategoria: {
    fontSize: 9,
    fontWeight: '800',
    color: azul_oscuro,
    letterSpacing: 0.8,
    marginBottom: 3,
    textTransform: 'uppercase',
  },
  tarjetaProductoNombre: {
    fontSize: 14,
    fontWeight: '600',
    color: texto_oscuro,
    lineHeight: 19,
    marginBottom: 5,
  },
  tarjetaProductoEstrellas: {
    fontSize: 12,
    color: ambar_suave,
    marginBottom: 4,
  },
  tarjetaProductoPrecio: {
    fontSize: 18,
    fontWeight: '900',
    color: azul_oscuro,
  },
  tarjetaProductoFlecha: {
    paddingLeft: 8,
  },
  tarjetaProductoFlechaTexto: {
    fontSize: 26,
    color: gris_borde,
    fontWeight: '300',
  },
  separadorLista: {
    height: 10,
  },
  listaPadding: {
    padding: 12,
    paddingBottom: 16,
  },

  // ── Pie de página ──
  piePagina: {
    backgroundColor: '#0A3680',
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  piePaginaPrueba: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  piePaginaDesarrollado: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 11,
    marginTop: 2,
  },
  piePaginaNombre: {
    color: blanco,
    fontWeight: '800',
  },

  // ── Detalle de producto ──
  detalleBarraSuperior: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: gris_fondo,
  },
  detalleBotonVolver: {
    paddingVertical: 6,
    paddingRight: 12,
  },
  detalleTextoVolver: {
    fontSize: 16,
    color: azul_oscuro,
    fontWeight: '700',
  },
  detalleBotonCarritoHeader: {
    padding: 6,
  },
  detalleBotonCarritoTexto: {
    fontSize: 24,
  },
  detalleCajaImagen: {
    width: width,
    height: 280,
    backgroundColor: blanco,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  detalleImagen: {
    width: width - 80,
    height: 230,
  },
  detallePillCategoria: {
    position: 'absolute',
    bottom: 12,
    right: 14,
    backgroundColor: azul_medio,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
  },
  detallePillCategoriaTexto: {
    color: blanco,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  detalleTarjetaInfo: {
    backgroundColor: blanco,
    marginTop: 10,
    marginHorizontal: 12,
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  detalleTitulo: {
    fontSize: 17,
    fontWeight: '700',
    color: texto_oscuro,
    lineHeight: 25,
    marginBottom: 12,
  },
  detalleFilaRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  detalleEstrellas: {
    fontSize: 15,
    color: ambar_suave,
    marginRight: 8,
  },
  detalleTextoRating: {
    fontSize: 12,
    color: gris_texto,
  },
  detalleDivisor: {
    height: 1,
    backgroundColor: gris_borde,
    marginBottom: 14,
  },
  detalleEtiquetaSeccion: {
    fontSize: 12,
    fontWeight: '800',
    color: gris_texto,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  detalleDescripcion: {
    fontSize: 14,
    color: gris_texto,
    lineHeight: 22,
  },
  detallePadding: {
    paddingBottom: 100,
  },
  detalleBotoneraInferior: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: blanco,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderColor: gris_borde,
    elevation: 12,
  },
  detalleEtiquetaPrecio: {
    fontSize: 11,
    color: gris_texto,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  detallePrecio: {
    fontSize: 24,
    fontWeight: '900',
    color: azul_oscuro,
  },
  detalleBotonAgregar: {
    backgroundColor: ambar,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    elevation: 5,
  },
  detalleBotonAgregarTexto: {
    color: blanco,
    fontSize: 14,
    fontWeight: '800',
  },

  // ── Carrito de compras ──
  carritoEncabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: azul_oscuro,
    paddingHorizontal: 16,
    paddingVertical: 14,
    elevation: 6,
  },
  carritoTextoVolver: {
    color: blanco,
    fontSize: 16,
    fontWeight: '700',
  },
  carritoTituloEncabezado: {
    color: blanco,
    fontSize: 17,
    fontWeight: '800',
  },
  carritoConteoItems: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 13,
  },
  carritoVacioContenedor: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 36,
  },
  carritoVacioIcono: {
    fontSize: 72,
    marginBottom: 18,
  },
  carritoVacioTitulo: {
    fontSize: 22,
    fontWeight: '800',
    color: texto_oscuro,
    marginBottom: 8,
  },
  carritoVacioSubtitulo: {
    fontSize: 14,
    color: gris_texto,
    textAlign: 'center',
    marginBottom: 26,
  },
  carritoBotonExplorar: {
    backgroundColor: azul_oscuro,
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: 12,
    elevation: 4,
  },
  carritoBotonExplorarTexto: {
    color: blanco,
    fontWeight: '700',
    fontSize: 15,
  },
  carritoEncabezadoTabla: {
    flexDirection: 'row',
    backgroundColor: blanco,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderColor: azul_oscuro,
  },
  carritoEncabezadoTablaTexto: {
    fontSize: 10,
    fontWeight: '800',
    color: azul_oscuro,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  carritoFila: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: blanco,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: gris_borde,
  },
  carritoFilaNumero: {
    width: 22,
    fontSize: 12,
    fontWeight: '700',
    color: gris_texto,
    textAlign: 'center',
  },
  carritoFilaImagen: {
    width: 58,
    height: 58,
    borderRadius: 8,
    backgroundColor: azul_claro,
    marginHorizontal: 8,
  },
  carritoFilaCentro: {
    flex: 1,
    marginRight: 6,
  },
  carritoFilaNombre: {
    fontSize: 12,
    fontWeight: '600',
    color: texto_oscuro,
    lineHeight: 17,
    marginBottom: 3,
  },
  carritoFilaPrecioUnit: {
    fontSize: 11,
    color: gris_texto,
    marginBottom: 6,
  },
  carritoFilaCantidadFila: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  carritoBotonCantidad: {
    backgroundColor: azul_oscuro,
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carritoBotonCantidadTexto: {
    color: blanco,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 22,
  },
  carritoValorCantidad: {
    fontSize: 15,
    fontWeight: '700',
    color: texto_oscuro,
    marginHorizontal: 12,
    minWidth: 22,
    textAlign: 'center',
  },
  carritoFilaDerecha: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    minHeight: 58,
  },
  carritoFilaSubtotal: {
    fontSize: 15,
    fontWeight: '900',
    color: azul_oscuro,
    marginBottom: 6,
  },
  carritoBotonEliminar: {
    padding: 4,
  },
  carritoBotonEliminarTexto: {
    fontSize: 20,
  },
  carritoResumenCaja: {
    backgroundColor: blanco,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderColor: gris_borde,
  },
  carritoResumenFila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  carritoResumenEtiqueta: {
    fontSize: 13,
    color: gris_texto,
  },
  carritoResumenValor: {
    fontSize: 13,
    fontWeight: '600',
    color: texto_oscuro,
  },
  carritoTotalFila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 2,
    borderColor: azul_oscuro,
    paddingTop: 10,
    marginTop: 4,
  },
  carritoTotalEtiqueta: {
    fontSize: 14,
    fontWeight: '900',
    color: texto_oscuro,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  carritoTotalValor: {
    fontSize: 22,
    fontWeight: '900',
    color: azul_oscuro,
  },
  carritoAcciones: {
    flexDirection: 'row',
    padding: 14,
    backgroundColor: blanco,
    borderTopWidth: 1,
    borderColor: gris_borde,
    gap: 10,
  },
  carritoBotonCancelar: {
    flex: 1,
    borderWidth: 2,
    borderColor: rojo,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  carritoBotonCancelarTexto: {
    color: rojo,
    fontSize: 14,
    fontWeight: '700',
  },
  carritoBotonPagar: {
    flex: 2,
    backgroundColor: verde,
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    elevation: 5,
  },
  carritoBotonPagarTexto: {
    color: blanco,
    fontSize: 14,
    fontWeight: '800',
  },
});

export default estilos;
