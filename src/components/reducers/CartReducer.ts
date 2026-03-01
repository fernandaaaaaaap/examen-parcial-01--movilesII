import {
  AGREGAR_AL_CARRITO,
  QUITAR_DEL_CARRITO,
  ACTUALIZAR_CANTIDAD,
  VACIAR_CARRITO,
  CARGAR_CARRITO,
} from '../actions/CartActionTypes';
import { CartItem, Product } from '../../models/Product';

type EstadoCarrito = {
  items: CartItem[];
};

const ESTADO_INICIAL: EstadoCarrito = {
  items: [],
};

const CartReducer = (state: EstadoCarrito = ESTADO_INICIAL, action: any): EstadoCarrito => {
  switch (action.type) {
    case AGREGAR_AL_CARRITO: {
      const producto: Product = action.payload;
      const existe = state.items.find(item => item.id === producto.id);
      if (existe) {
        return {
          items: state.items.map(item =>
            item.id === producto.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }
      return {
        items: [...state.items, { ...producto, quantity: 1 }],
      };
    }

    case QUITAR_DEL_CARRITO:
      return {
        items: state.items.filter(item => item.id !== action.payload),
      };

    case ACTUALIZAR_CANTIDAD: {
      const { idProducto, cantidad } = action.payload;
      if (cantidad <= 0) {
        return {
          items: state.items.filter(item => item.id !== idProducto),
        };
      }
      return {
        items: state.items.map(item =>
          item.id === idProducto ? { ...item, quantity: cantidad } : item,
        ),
      };
    }

    case VACIAR_CARRITO:
      return ESTADO_INICIAL;

    case CARGAR_CARRITO:
      return { items: action.payload };

    default:
      return state;
  }
};

export default CartReducer;
