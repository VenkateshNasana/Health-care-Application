import api from './api';

export const billingService = {
    async getBillingCodes() {
        const response = await api.get('/billing/codes/');
        return response.data;
    },

    async getBillingCode(id) {
        const response = await api.get(`/billing/codes/${{id}}/`);
        return response.data;
    },

    async createBillingCode(data) {
        const response = await api.post('/billing/codes/', data);
        return response.data;
    },

    async updateBillingCode(id, data) {
        const response = await api.patch(`/billing/codes/${{id}}/`, data);
        return response.data;
    },

    async deleteBillingCode(id) {
        await api.delete(`/billing/codes/${{id}}/`);
    },

    async getInvoices(filters = {{}}) {
        const response = await api.get('/billing/invoices/', {{ params: filters }});
        return response.data;
    },

    async getInvoice(id) {
        const response = await api.get(`/billing/invoices/${{id}}/`);
        return response.data;
    },

    async createInvoice(data) {
        const response = await api.post('/billing/invoices/', data);
        return response.data;
    },

    async updateInvoice(id, data) {
        const response = await api.patch(`/billing/invoices/${{id}}/`, data);
        return response.data;
    },

    async sendInvoice(id) {
        const response = await api.post(`/billing/invoices/${{id}}/send/`);
        return response.data;
    },

    async cancelInvoice(id) {
        const response = await api.post(`/billing/invoices/${{id}}/cancel/`);
        return response.data;
    },

    async getInvoiceItems(invoiceId) {
        const response = await api.get(`/billing/invoices/${{invoiceId}}/items/`);
        return response.data;
    },

    async getPayments(filters = {{}}) {
        const response = await api.get('/billing/payments/', {{ params: filters }});
        return response.data;
    },

    async createPayment(data) {
        const response = await api.post('/billing/payments/', data);
        return response.data;
    },

    async getPayment(id) {
        const response = await api.get(`/billing/payments/${{id}}/`);
        return response.data;
    },

    async getInvoicePayments(invoiceId) {
        const response = await api.get(`/billing/invoices/${{invoiceId}}/payments/`);
        return response.data;
    },

    async getReminders() {
        const response = await api.get('/billing/reminders/');
        return response.data;
    },
};