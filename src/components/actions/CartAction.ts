import {
  AGREGAR_AL_CARRITO,
  QUITAR_DEL_CARRITO,
  ACTUALIZAR_CANTIDAD,
  VACIAR_CARRITO,
  CARGAR_CARRITO,
} from './CartActionTypes';
import { Product, CartItem } from '../../models/Product';

export const agregarAlCarritoAction = (producto: Product) => ({
  type: AGREGAR_AL_CARRITO,
  payload: producto,
});

export const quitarDelCarritoAction = (idProducto: number) => ({
  type: QUITAR_DEL_CARRITO,
  payload: idProducto,
});

export const actualizarCantidadAction = (idProducto: number, cantidad: number) => ({
  type: ACTUALIZAR_CANTIDAD,
  payload: { idProducto, cantidad },
});

export const vaciarCarritoAction = () => ({
  type: VACIAR_CARRITO,
});

export const cargarCarritoAction = (items: CartItem[]) => ({
  type: CARGAR_CARRITO,
  payload: items,
});
