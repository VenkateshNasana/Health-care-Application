import api from './api';

export const documentsService = {
    async getCategories() {
        const response = await api.get('/documents/categories/');
        return response.data;
    },

    async getDocuments(filters = {{}}) {
        const response = await api.get('/documents/documents/', {{ params: filters }});
        return response.data;
    },

    async getDocument(id) {
        const response = await api.get(`/documents/documents/${{id}}/`);
        return response.data;
    },

    async uploadDocument(formData) {
        const response = await api.post('/documents/documents/', formData, {{
            headers: {{ 'Content-Type': 'multipart/form-data' }}
        }});
        return response.data;
    },

    async updateDocument(id, data) {
        const response = await api.patch(`/documents/documents/${{id}}/`, data);
        return response.data;
    },

    async deleteDocument(id) {
        await api.delete(`/documents/documents/${{id}}/`);
    },

    async downloadDocument(id) {
        const response = await api.get(`/documents/documents/${{id}}/download/`, {{
            responseType: 'blob'
        }});
        return response.data;
    },

    async getSharedDocuments() {
        const response = await api.get('/documents/shared/');
        return response.data;
    },

    async shareDocument(documentId, data) {
        const response = await api.post(`/documents/documents/${{documentId}}/share/`, data);
        return response.data;
    },

    async unshareDocument(documentId, userId) {
        await api.delete(`/documents/documents/${{documentId}}/share/${{userId}}/`);
    },

    async getTemplates() {
        const response = await api.get('/documents/templates/');
        return response.data;
    },

    async createTemplate(data) {
        const response = await api.post('/documents/templates/', data);
        return response.data;
    },

    async generateFromTemplate(templateId, data) {
        const response = await api.post(`/documents/templates/${{templateId}}/generate/`, data);
        return response.data;
    },

    async verifyDocument(id) {
        const response = await api.post(`/documents/documents/${{id}}/verify/`);
        return response.data;
    },
};