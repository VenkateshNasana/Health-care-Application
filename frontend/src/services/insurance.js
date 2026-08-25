import api from './api';

export const insuranceService = {
    async getProviders() {
        const response = await api.get('/insurance/providers/');
        return response.data;
    },

    async getProvider(id) {
        const response = await api.get(`/insurance/providers/${{id}}/`);
        return response.data;
    },

    async createProvider(data) {
        const response = await api.post('/insurance/providers/', data);
        return response.data;
    },

    async updateProvider(id, data) {
        const response = await api.patch(`/insurance/providers/${{id}}/`, data);
        return response.data;
    },

    async getPolicies(filters = {{}}) {
        const response = await api.get('/insurance/policies/', {{ params: filters }});
        return response.data;
    },

    async getPolicy(id) {
        const response = await api.get(`/insurance/policies/${{id}}/`);
        return response.data;
    },

    async createPolicy(data) {
        const response = await api.post('/insurance/policies/', data);
        return response.data;
    },

    async updatePolicy(id, data) {
        const response = await api.patch(`/insurance/policies/${{id}}/`, data);
        return response.data;
    },

    async getClaims(filters = {{}}) {
        const response = await api.get('/insurance/claims/', {{ params: filters }});
        return response.data;
    },

    async getClaim(id) {
        const response = await api.get(`/insurance/claims/${{id}}/`);
        return response.data;
    },

    async createClaim(data) {
        const response = await api.post('/insurance/claims/', data);
        return response.data;
    },

    async updateClaim(id, data) {
        const response = await api.patch(`/insurance/claims/${{id}}/`, data);
        return response.data;
    },

    async submitClaim(id) {
        const response = await api.post(`/insurance/claims/${{id}}/submit/`);
        return response.data;
    },

    async verifyEligibility(patientId, providerId) {
        const response = await api.post('/insurance/verify/', {{ patient: patientId, provider: providerId }});
        return response.data;
    },
};