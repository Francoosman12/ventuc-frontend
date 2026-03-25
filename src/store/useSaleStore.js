import { create } from 'zustand';
import api from '../api/api';

export const useSaleStore = create((set, get) => ({
  // --- ESTADO ---
  cart: [],
  total: 0,
  loading: false,
  salesList: [],
  sellersStats: [], // Estado para el ranking de vendedores

  // --- LÓGICA DEL CARRITO (POS) ---
  
  // Agrega producto o suma cantidad si ya existe (Estilo Supermercado)
  addToCart: (product) => {
    const { cart } = get();
    const existing = cart.find((item) => item.productId === product._id);

    if (existing) {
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
          priceAtSale: product.salePrice,
          totalItem: product.salePrice,
        }],
      });
    }
    get().calculateTotal();
  },

  removeFromCart: (productId) => {
    set({ cart: get().cart.filter(item => item.productId !== productId) });
    get().calculateTotal();
  },

  calculateTotal: () => {
    const total = get().cart.reduce((sum, item) => sum + item.totalItem, 0);
    set({ total });
  },

  // --- ACCIONES ASÍNCRONAS (API) ---

  // Procesar el pago en el POS
  processSale: async (paymentMethod) => {
    set({ loading: true });
    try {
      const saleData = {
        items: get().cart,
        totalAmount: get().total,
        paymentMethod: paymentMethod.toUpperCase()
      };
      const { data } = await api.post('/sales', saleData);
      
      // Limpiar carrito tras éxito
      set({ cart: [], total: 0, loading: false });
      
      return { success: true, saleId: data._id };
    } catch (error) {
      set({ loading: false });
      return { success: false, error: error.response?.data?.message || "Error al procesar la venta" };
    }
  },

  // Obtener historial de ventas (Para Finanzas/Auditoría)
  fetchSales: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/sales');
      set({ salesList: data, loading: false });
    } catch (error) {
      console.error("Error al obtener ventas:", error);
      set({ loading: false });
    }
  },

  // Obtener ranking de vendedores (Para Dashboard/Finanzas)
  fetchSellersStats: async () => {
    try {
      const { data } = await api.get('/sales/by-seller');
      set({ sellersStats: data });
    } catch (error) {
      console.error("Error al cargar ranking de vendedores:", error);
    }
  },
  
  // Limpiar estados (Útil al hacer logout)
  clearSalesStore: () => {
    set({ cart: [], total: 0, salesList: [], sellersStats: [] });
  }
}));