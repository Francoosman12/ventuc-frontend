import { create } from 'zustand';
import api, { unwrapList } from '../api/api';

export const useInventoryStore = create((set, get) => ({
  products: [],
  pagination: null,
  loading: false,

  fetchProducts: async (params = {}) => {
    set({ loading: true });
    try {
      // Por default pedimos hasta 500 (límite del backend) para mantener compat
      // con páginas que filtran/paginan en cliente (Inventory, POS).
      const { data } = await api.get('/products', {
        params: { limit: 500, ...params }
      });
      const { items, pagination } = unwrapList(data);
      set({ products: items, pagination, loading: false });
    } catch (error) {
      console.error('Error fetching products', error);
      set({ loading: false });
    }
  },

  addProduct: async (productData) => {
    try {
      const { data } = await api.post('/products', productData);
      set((state) => ({ products: [data, ...state.products] }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || error.response?.data?.details?.[0]
      };
    }
  },

  updateProduct: async (id, productData) => {
    try {
      const { data } = await api.put(`/products/${id}`, productData);
      set((state) => ({
        products: state.products.map((p) => (p._id === id ? data : p)),
      }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || error.response?.data?.details?.[0]
      };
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
      return {
        success: false,
        error: error.response?.data?.message || 'No se pudo eliminar el producto'
      };
    }
  },
}));