import api from './api';

export const labsService = {
    async getCategories() {
        const response = await api.get('/labs/categories/');
        return response.data;
    },

    async getCategory(id) {
        const response = await api.get(`/labs/categories/${{id}}/`);
        return response.data;
    },

    async getTests(filters = {{}}) {
        const response = await api.get('/labs/tests/', {{ params: filters }});
        return response.data;
    },

    async getTest(id) {
        const response = await api.get(`/labs/tests/${{id}}/`);
        return response.data;
    },

    async createTest(data) {
        const response = await api.post('/labs/tests/', data);
        return response.data;
    },

    async getOrders(filters = {{}}) {
        const response = await api.get('/labs/orders/', {{ params: filters }});
        return response.data;
    },

    async getOrder(id) {
        const response = await api.get(`/labs/orders/${{id}}/`);
        return response.data;
    },

    async createOrder(data) {
        const response = await api.post('/labs/orders/', data);
        return response.data;
    },

    async updateOrder(id, data) {
        const response = await api.patch(`/labs/orders/${{id}}/`, data);
        return response.data;
    },

    async getOrderItems(orderId) {
        const response = await api.get(`/labs/orders/${{orderId}}/items/`);
        return response.data;
    },

    async addOrderItem(orderId, data) {
        const response = await api.post(`/labs/orders/${{orderId}}/items/`, data);
        return response.data;
    },

    async getResults(filters = {{}}) {
        const response = await api.get('/labs/results/', {{ params: filters }});
        return response.data;
    },

    async createResult(data) {
        const response = await api.post('/labs/results/', data);
        return response.data;
    },

    async getReports(orderId) {
        const response = await api.get(`/labs/orders/${{orderId}}/reports/`);
        return response.data;
    },

    async generateReport(orderId) {
        const response = await api.post(`/labs/orders/${{orderId}}/generate-report/`);
        return response.data;
    },
};