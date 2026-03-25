import { create } from 'zustand';
import api from '../api/api';

export const useDashboardStore = create((set) => ({
  summary: null,
  loading: true,

  fetchSummary: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/dashboard/summary');
      set({ summary: data, loading: false });
    } catch (error) {
      console.error("Error cargando dashboard", error);
      set({ loading: false });
    }
  }
}));