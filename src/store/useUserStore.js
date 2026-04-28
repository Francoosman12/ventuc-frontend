import { create } from 'zustand';
import api, { unwrapList } from '../api/api';

export const useUserStore = create((set) => ({
  users: [],
  loading: false,

  fetchUsers: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/users');
      const { items } = unwrapList(data);
      set({ users: items, loading: false });
    } catch (error) {
      set({ loading: false });
    }
  },

  createUser: async (userData) => {
    try {
      const { data } = await api.post('/users', userData);
      set((state) => ({ users: [...state.users, data] }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || error.response?.data?.details?.[0]
      };
    }
  },

  // FIX: faltaba en el store original. UserModal lo usaba pero no existía.
  updateUser: async (id, userData) => {
    try {
      // Si el password viene vacío, lo sacamos para no pisar el actual
      const payload = { ...userData };
      if (!payload.password) delete payload.password;

      const { data } = await api.put(`/users/${id}`, payload);
      set((state) => ({
        users: state.users.map(u => u._id === id ? { ...u, ...data.user } : u)
      }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || error.response?.data?.details?.[0]
      };
    }
  },

  deleteUser: async (id) => {
    try {
      await api.delete(`/users/${id}`);
      set((state) => ({ users: state.users.filter(u => u._id !== id) }));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message
      };
    }
  }
}));