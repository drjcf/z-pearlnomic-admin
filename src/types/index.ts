// src/types/index.ts

export interface NomicConfig {
  datasetId: string;
  projectionId: string;
  apiToken: string;
  atlasUrl: string;
}

export interface DatasetStats {
  totalDocuments: number;
  avgTextLength: number;
  textLengthRange: { min: number; max: number };
  avgSections: number;
  topicClusters: number;
  lastUpdated: string;
}

export interface Document {
  id: string;
  title: string;
  text: string;
  filename: string;
  text_length: number;
  sections_count: number;
}

export interface SearchResult {
  id: string;
  title: string;
  similarity_score: number;
  excerpt: string;
}

export interface Topic {
  id: number;
  label: string;
  count: number;
  description?: string;
}

export interface ApiEndpoint {
  name: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  url: string;
  description: string;
  samplePayload?: any;
}
