import { create } from 'zustand';
import api from '../api/api';

export const useUserStore = create((set) => ({
  users: [],
  loading: false,

  fetchUsers: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/users');
      set({ users: data, loading: false });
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
      return { success: false, error: error.response?.data?.message };
    }
  },

  deleteUser: async (id) => {
    try {
      await api.delete(`/users/${id}`);
      set((state) => ({ users: state.users.filter(u => u._id !== id) }));
      return { success: true };
    } catch (error) {
      return { success: false };
    }
  }
}));