import api from './api';

export const medicationsService = {
    async getCategories() {
        const response = await api.get('/medications/categories/');
        return response.data;
    },

    async getMedications(filters = {{}}) {
        const response = await api.get('/medications/medications/', {{ params: filters }});
        return response.data;
    },

    async getMedication(id) {
        const response = await api.get(`/medications/medications/${{id}}/`);
        return response.data;
    },

    async createMedication(data) {
        const response = await api.post('/medications/medications/', data);
        return response.data;
    },

    async updateMedication(id, data) {
        const response = await api.patch(`/medications/medications/${{id}}/`, data);
        return response.data;
    },

    async getPrescriptions(filters = {{}}) {
        const response = await api.get('/medications/prescriptions/', {{ params: filters }});
        return response.data;
    },

    async getPrescription(id) {
        const response = await api.get(`/medications/prescriptions/${{id}}/`);
        return response.data;
    },

    async createPrescription(data) {
        const response = await api.post('/medications/prescriptions/', data);
        return response.data;
    },

    async updatePrescription(id, data) {
        const response = await api.patch(`/medications/prescriptions/${{id}}/`, data);
        return response.data;
    },

    async getPrescriptionItems(prescriptionId) {
        const response = await api.get(`/medications/prescriptions/${{prescriptionId}}/items/`);
        return response.data;
    },

    async createPrescriptionItem(prescriptionId, data) {
        const response = await api.post(`/medications/prescriptions/${{prescriptionId}}/items/`, data);
        return response.data;
    },

    async requestRefill(prescriptionItemId) {
        const response = await api.post(`/medications/refills/`, {{ prescription_item: prescriptionItemId }});
        return response.data;
    },

    async getRefills(filters = {{}}) {
        const response = await api.get('/medications/refills/', {{ params: filters }});
        return response.data;
    },

    async approveRefill(id) {
        const response = await api.post(`/medications/refills/${{id}}/approve/`);
        return response.data;
    },

    async getInteractions(medicationId) {
        const response = await api.get(`/medications/interactions/?medication=${{medicationId}}`);
        return response.data;
    },

    async getAllInteractions() {
        const response = await api.get('/medications/interactions/');
        return response.data;
    },
};