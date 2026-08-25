import api from './api';

export const messagingService = {
    async getThreads() {
        const response = await api.get('/messaging/threads/');
        return response.data;
    },

    async getThread(id) {
        const response = await api.get(`/messaging/threads/${{id}}/`);
        return response.data;
    },

    async createThread(data) {
        const response = await api.post('/messaging/threads/', data);
        return response.data;
    },

    async getMessages(threadId, filters = {{}}) {
        const response = await api.get(`/messaging/threads/${{threadId}}/messages/`, {{ params: filters }});
        return response.data;
    },

    async sendMessage(threadId, data) {
        const response = await api.post(`/messaging/threads/${{threadId}}/messages/`, data);
        return response.data;
    },

    async editMessage(threadId, messageId, data) {
        const response = await api.patch(`/messaging/threads/${{threadId}}/messages/${{messageId}}/`, data);
        return response.data;
    },

    async deleteMessage(threadId, messageId) {
        await api.delete(`/messaging/threads/${{threadId}}/messages/${{messageId}}/`);
    },

    async markAsRead(threadId) {
        const response = await api.post(`/messaging/threads/${{threadId}}/mark-read/`);
        return response.data;
    },

    async archiveThread(threadId) {
        const response = await api.post(`/messaging/threads/${{threadId}}/archive/`);
        return response.data;
    },

    async unarchiveThread(threadId) {
        const response = await api.post(`/messaging/threads/${{threadId}}/unarchive/`);
        return response.data;
    },

    async getParticipants(threadId) {
        const response = await api.get(`/messaging/threads/${{threadId}}/participants/`);
        return response.data;
    },

    async addParticipant(threadId, userId) {
        const response = await api.post(`/messaging/threads/${{threadId}}/participants/`, {{ user: userId }});
        return response.data;
    },

    async removeParticipant(threadId, userId) {
        await api.delete(`/messaging/threads/${{threadId}}/participants/${{userId}}/`);
    },

    async getUnreadCount() {
        const response = await api.get('/messaging/unread-count/');
        return response.data;
    },
};