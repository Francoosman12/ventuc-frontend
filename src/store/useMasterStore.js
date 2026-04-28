import { create } from 'zustand';
import api, { unwrapList } from '../api/api';

export const useMasterStore = create((set, get) => ({
    // Estado
    overview: null,
    tenants: [],
    pagination: null,
    selectedTenant: null,
    loading: false,
    loadingDetail: false,

    // === Métricas globales ===
    fetchOverview: async () => {
        set({ loading: true });
        try {
            const { data } = await api.get('/master/stats');
            set({ overview: data, loading: false });
        } catch (error) {
            console.error('Error al cargar overview:', error);
            set({ loading: false });
        }
    },

    // === Listado de tenants ===
    fetchTenants: async (params = {}) => {
        set({ loading: true });
        try {
            const { data } = await api.get('/master/tenants', { params });
            const { items, pagination } = unwrapList(data);
            set({ tenants: items, pagination, loading: false });
        } catch (error) {
            console.error('Error al cargar tenants:', error);
            set({ loading: false });
        }
    },

    // === Detalle de un tenant ===
    fetchTenantDetail: async (id) => {
        set({ loadingDetail: true, selectedTenant: null });
        try {
            const { data } = await api.get(`/master/tenants/${id}`);
            set({ selectedTenant: data, loadingDetail: false });
        } catch (error) {
            console.error('Error al cargar detalle:', error);
            set({ loadingDetail: false });
        }
    },

    clearSelectedTenant: () => set({ selectedTenant: null }),

    // === Acciones ===
    changePlan: async (id, plan, durationDays = 30) => {
        try {
            const { data } = await api.patch(`/master/tenants/${id}/plan`, { plan, durationDays });
            await get().fetchTenantDetail(id);
            return { success: true, data };
        } catch (error) {
            return { success: false, error: error.response?.data?.message };
        }
    },

    updateFeatures: async (id, features) => {
        try {
            await api.patch(`/master/tenants/${id}/features`, { features });
            await get().fetchTenantDetail(id);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.message };
        }
    },

    extendTrial: async (id, days) => {
        try {
            await api.post(`/master/tenants/${id}/extend-trial`, { days });
            await get().fetchTenantDetail(id);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.message };
        }
    },

    suspendTenant: async (id, reason) => {
        try {
            await api.patch(`/master/tenants/${id}/suspend`, { reason });
            await get().fetchTenantDetail(id);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.message };
        }
    },

    reactivateTenant: async (id, plan) => {
        try {
            await api.patch(`/master/tenants/${id}/reactivate`, { plan });
            await get().fetchTenantDetail(id);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.message };
        }
    },

    toggleMercadoPago: async (id, enabled) => {
        try {
            await api.patch(`/master/tenants/${id}/mercadopago`, { enabled });
            await get().fetchTenantDetail(id);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.response?.data?.message };
        }
    }
}));