import { create } from 'zustand';
import api from '../api/api';

export const useInventoryStore = create((set, get) => ({
  products: [],
  loading: false,

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/products');
      set({ products: data, loading: false });
    } catch (error) {
      console.error("Error fetching products", error);
      set({ loading: false });
    }
  },

  addProduct: async (productData) => {
    try {
      const { data } = await api.post('/products', productData);
      set((state) => ({ products: [data, ...state.products] }));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  // Añadir esto dentro de tu useInventoryStore
updateProduct: async (id, productData) => {
  try {
    const { data } = await api.put(`/products/${id}`, productData);
    set((state) => ({
      products: state.products.map((p) => (p._id === id ? data : p)),
    }));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.response?.data?.message };
  }
},

deleteProduct: async (id) => {
  try {
    await api.delete(`/products/${id}`);
    set((state) => ({
      products: state.products.filter((p) => p._id !== id),
    }));
    return { success: true };
  } catch (error) {
    return { success: false, error: "No se pudo eliminar el producto" };
  }
},
}));