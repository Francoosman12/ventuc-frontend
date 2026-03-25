import { create } from 'zustand';
import api from '../api/api';

export const useFinanceStore = create((set, get) => ({
  activeSession: null,
  loading: false,
    financeHistory: [],
  financeStats: null,

  checkActiveSession: async () => {
    set({ loading: true });
    try {
      // Endpoint que creamos en el backend para ver si hay caja abierta
      const { data } = await api.get('/finance/status'); 
      set({ activeSession: data, loading: false });
    } catch (error) {
      set({ activeSession: null, loading: false });
    }
  },

 
openBox: async (openingBalance) => {
    try {
      const { data } = await api.post('/finance/open', { 
        openingBalance: Number(openingBalance) // Forzamos que sea número
      });
      set({ activeSession: data });
      return { success: true };
    } catch (error) {
      console.log(error.response.data); // Esto te mostrará el mensaje del Paso 1 en la consola
      return { success: false, error: error.response?.data?.message };
    }
},

fetchFinanceData: async () => {
    set({ loading: true });
    try {
      const statsRes = await api.get('/finance/stats');
      const historyRes = await api.get('/finance/history');
      set({ 
        financeStats: statsRes.data, 
        financeHistory: historyRes.data,
        loading: false 
      });
    } catch (error) {
      console.error("Error al cargar finanzas", error);
      set({ loading: false });
    }
  }


}));