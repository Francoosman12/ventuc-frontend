import { create } from 'zustand';
import api, { unwrapList } from '../api/api';

export const useSupplierStore = create((set) => ({
  suppliers: [],
  loading: false,

  fetchSuppliers: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/suppliers');
      const { items } = unwrapList(data);
      set({ suppliers: items, loading: false });
    } catch (error) {
      set({ loading: false });
    }
  },

  addSupplier: async (supplierData) => {
    try {
      const { data } = await api.post('/suppliers', supplierData);
      set((state) => ({ suppliers: [...state.suppliers, data] }));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  updateSupplier: async (id, supplierData) => {
    try {
      const { data } = await api.put(`/suppliers/${id}`, supplierData);
      set((state) => ({
        suppliers: state.suppliers.map((s) => (s._id === id ? data : s)),
      }));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  deleteSupplier: async (id) => {
    try {
      await api.delete(`/suppliers/${id}`);
      set((state) => ({
        suppliers: state.suppliers.filter((s) => s._id !== id),
      }));
      return { success: true };
    } catch (error) {
      return { success: false };
    }
  }
}));