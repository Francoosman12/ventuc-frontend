import { create } from 'zustand';
import api, { unwrapList } from '../api/api';

export const useFinanceStore = create((set, get) => ({
  activeSession: null,
  loading: false,
  financeHistory: [],
  financeStats: null,

  checkActiveSession: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/finance/status');
      set({ activeSession: data, loading: false });
    } catch (error) {
      // 404 esperado cuando no hay caja abierta
      set({ activeSession: null, loading: false });
    }
  },

  openBox: async (openingBalance, notes = '') => {
    try {
      const { data } = await api.post('/finance/open', {
        openingBalance: Number(openingBalance),
        notes
      });
      set({ activeSession: data });
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al abrir caja'
      };
    }
  },

  // FIX: faltaba esta función en el store original
  closeBox: async (closingBalance) => {
    try {
      const { data } = await api.post('/finance/close', {
        closingBalance: Number(closingBalance)
      });
      set({ activeSession: null });
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Error al cerrar caja'
      };
    }
  },

  fetchFinanceData: async () => {
    set({ loading: true });
    try {
      const [statsRes, historyRes] = await Promise.all([
        api.get('/finance/stats'),
        api.get('/finance/history', { params: { limit: 100 } })
      ]);

      const { items: history } = unwrapList(historyRes.data);

      set({
        financeStats: statsRes.data,
        financeHistory: history,
        loading: false
      });
    } catch (error) {
      console.error('Error al cargar finanzas', error);
      set({ loading: false });
    }
  }
}));