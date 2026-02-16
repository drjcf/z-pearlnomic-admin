// src/services/nomicService.ts
import axios from 'axios';

const NOMIC_API_BASE = 'https://api-atlas.nomic.ai';
const DATASET_ID = 'caaac2d5-8de4-4d42-bea1-96ff5a885521';
const PROJECTION_ID = '8219a462-3bd7-4646-a675-b16a591d12ef';
const API_TOKEN = 'nk-HZu1SI7wUfAFD0cPJvjIYojIGyMdYGp_ZqOJaAuD4-8';

const nomicApi = axios.create({
  baseURL: NOMIC_API_BASE,
  headers: {
    'Authorization': `Bearer ${API_TOKEN}`,
    'Content-Type': 'application/json'
  }
});

export const nomicService = {
  // Get dataset information
  getDatasetInfo: async () => {
    try {
      const response = await nomicApi.get(`/v1/datasets/${DATASET_ID}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching dataset info:', error);
      throw error;
    }
  },

  // Search documents
  searchDocuments: async (query: string, limit: number = 10) => {
    try {
      const response = await nomicApi.post(`/v1/datasets/${DATASET_ID}/search`, {
        query,
        limit
      });
      return response.data;
    } catch (error) {
      console.error('Error searching documents:', error);
      throw error;
    }
  },

  // Get topics
  getTopics: async () => {
    try {
      const response = await nomicApi.get(`/v1/projections/${PROJECTION_ID}/topics`);
      return response.data;
    } catch (error) {
      console.error('Error fetching topics:', error);
      throw error;
    }
  },

  // Get similar documents
  getSimilarDocuments: async (documentId: string, limit: number = 5) => {
    try {
      const response = await nomicApi.post(`/v1/datasets/${DATASET_ID}/similar`, {
        document_id: documentId,
        limit
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching similar documents:', error);
      throw error;
    }
  }
};

export { DATASET_ID, PROJECTION_ID, API_TOKEN };
