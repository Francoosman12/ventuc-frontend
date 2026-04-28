import { create } from 'zustand';
import api, { unwrapList } from '../api/api';

export const useSaleStore = create((set, get) => ({
  // --- ESTADO ---
  cart: [],
  total: 0,
  loading: false,
  salesList: [],
  salesPagination: null,
  sellersStats: [],

  // --- LÓGICA DEL CARRITO (POS) ---
  // El cart sigue manteniendo precio/total para mostrar en la UI,
  // pero al enviar al backend solo mandamos productId + quantity (Fix #8 del backend).

  addToCart: (product) => {
    if (!product || product.stock <= 0) return;

    const { cart } = get();
    const existing = cart.find((item) => item.productId === product._id);

    if (existing) {
      // No permitir sumar más allá del stock disponible
      if (existing.quantity >= product.stock) {
        return;
      }
      const updatedCart = cart.map((item) =>
        item.productId === product._id
          ? {
              ...item,
              quantity: item.quantity + 1,
              totalItem: (item.quantity + 1) * item.priceAtSale
            }
          : item
      );
      set({ cart: updatedCart });
    } else {
      set({
        cart: [...cart, {
          productId: product._id,
          name: product.name,
          quantity: 1,
          priceAtSale: product.salePrice, // solo para mostrar en UI
          totalItem: product.salePrice,
          maxStock: product.stock
        }],
      });
    }
    get().calculateTotal();
  },

  removeFromCart: (productId) => {
    set({ cart: get().cart.filter(item => item.productId !== productId) });
    get().calculateTotal();
  },

  clearCart: () => {
    set({ cart: [], total: 0 });
  },

  calculateTotal: () => {
    const total = get().cart.reduce((sum, item) => sum + item.totalItem, 0);
    set({ total });
  },

  // --- ACCIONES ASÍNCRONAS (API) ---

  // Procesar el pago en el POS
  // FIX #8 del backend: ahora mandamos SOLO productId y quantity.
  processSale: async (paymentMethod) => {
    set({ loading: true });
    try {
      const saleData = {
        items: get().cart.map(item => ({
          productId: item.productId,
          quantity: item.quantity
        })),
        paymentMethod: paymentMethod.toUpperCase()
      };
      const { data } = await api.post('/sales', saleData);

      set({ cart: [], total: 0, loading: false });

      return { success: true, saleId: data._id, sale: data };
    } catch (error) {
      set({ loading: false });
      return {
        success: false,
        error: error.response?.data?.message
            || error.response?.data?.details?.[0]
            || 'Error al procesar la venta'
      };
    }
  },

  fetchSales: async (params = {}) => {
    set({ loading: true });
    try {
      const { data } = await api.get('/sales', {
        params: { limit: 100, ...params }
      });
      const { items, pagination } = unwrapList(data);
      set({ salesList: items, salesPagination: pagination, loading: false });
    } catch (error) {
      console.error('Error al obtener ventas:', error);
      set({ loading: false });
    }
  },

  fetchSellersStats: async (params = {}) => {
    try {
      const { data } = await api.get('/sales/by-seller', { params });
      set({ sellersStats: Array.isArray(data) ? data : [] });
    } catch (error) {
      console.error('Error al cargar ranking de vendedores:', error);
      set({ sellersStats: [] });
    }
  },

  clearSalesStore: () => {
    set({ cart: [], total: 0, salesList: [], sellersStats: [] });
  }
}));