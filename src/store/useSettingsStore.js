import { create } from 'zustand';
import api from '../api/api';

export const useSettingsStore = create((set, get) => ({
    settings: null,
    subscription: null,
    features: null,
    integrations: null,
    tenantInfo: null,
    loading: false,

    fetchSettings: async () => {
        set({ loading: true });
        try {
            const { data } = await api.get('/settings');
            set({
                tenantInfo: data.tenant,
                subscription: data.subscription,
                settings: data.settings,
                features: data.features,
                integrations: data.integrations,
                loading: false
            });
        } catch (error) {
            console.error('Error al cargar settings', error);
            set({ loading: false });
        }
    },

    // Helper genérico que toma un bloque y un objeto
    updateBlock: async (block, payload) => {
        try {
            const { data } = await api.patch(`/settings/${block}`, payload);
            set((state) => ({
                settings: {
                    ...state.settings,
                    [block === 'tax-info' ? 'taxInfo' : block]: data.settings[block === 'tax-info' ? 'taxInfo' : block]
                }
            }));
            return { success: true };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message
                    || error.response?.data?.details?.[0]
                    || 'Error al guardar'
            };
        }
    },

    updateBusinessInfo: async (payload) => {
        try {
            const { data } = await api.patch('/settings/business', payload);
            set((state) => ({
                tenantInfo: { ...state.tenantInfo, ...data.tenant }
            }));
            return { success: true };
        } catch (error) {
            return {
                success: false,
                error: error.response?.data?.message || 'Error al guardar'
            };
        }
    },

    // Helper que el resto de la app usa para chequear features
    hasFeature: (featureName) => {
        const features = get().features;
        return features?.[featureName] === true;
    },

    // Helper para chequear estado de suscripción
    isSubscriptionActive: () => {
        const status = get().subscription?.status;
        return status === 'ACTIVE' || status === 'GRACE_PERIOD';
    },

    daysUntilTrialEnd: () => {
        const sub = get().subscription;
        if (!sub?.trialEndsAt) return null;
        const ms = new Date(sub.trialEndsAt) - new Date();
        return Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)));
    }
}));