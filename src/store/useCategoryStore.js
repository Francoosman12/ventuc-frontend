import { create } from 'zustand';
import api, { unwrapList } from '../api/api';

export const useCategoryStore = create((set, get) => ({
  categories: [],
  loading: false,

  fetchCategories: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/categories');
      const { items } = unwrapList(data);
      set({ categories: items, loading: false });
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      set({ loading: false });
    }
  },

  addCategory: async (categoryData) => {
    try {
      const { data } = await api.post('/categories', categoryData);
      set((state) => ({ categories: [...state.categories, data] }));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  deleteCategory: async (id) => {
    try {
      await api.delete(`/categories/${id}`);
      set((state) => ({ categories: state.categories.filter(c => c._id !== id) }));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  },

  syncCategories: async () => {
    set({ loading: true });
    try {
      await api.get('/categories/sync');
      const { data } = await api.get('/categories');
      const { items } = unwrapList(data);
      set({ categories: items, loading: false });
      return { success: true };
    } catch (error) {
      console.error('Error en sincronización:', error);
      set({ loading: false });
      return { success: false };
    }
  },

  updateCategory: async (id, categoryData) => {
    try {
      const { data } = await api.put(`/categories/${id}`, categoryData);
      set((state) => ({
        categories: state.categories.map((c) => (c._id === id ? data : c)),
      }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al actualizar'
      };
    }
  },

  bulkDeleteCategories: async (ids) => {
    try {
      await api.post('/categories/bulk-delete', { ids });
      set((state) => ({
        categories: state.categories.filter(c => !ids.includes(c._id))
      }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error en borrado masivo'
      };
    }
  },

  bulkUpdateParent: async (ids, newParentId) => {
    try {
      await api.post('/categories/bulk-update-parent', { ids, newParentId });
      set((state) => ({
        categories: state.categories.map(c =>
          ids.includes(c._id) ? { ...c, parent: newParentId } : c
        )
      }));
      return { success: true };
    } catch (error) {
      return { success: false };
    }
  }
}));