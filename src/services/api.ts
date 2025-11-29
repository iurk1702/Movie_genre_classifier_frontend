// API service for connecting to the backend

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export interface GenreProbability {
  genre: string;
  probability: number;
}

export interface PredictResponse {
  genres: string[];
  probabilities: Record<string, number>;
  top_genres: GenreProbability[];
}

export interface PredictRequest {
  dialogue: string;
}

export interface ResearchOverview {
  title: string;
  objective: string;
  dataset_description: string;
  methodology: string[];
  key_findings: string[];
}

export interface GenreDistributionData {
  genres: string[];
  counts: number[];
  percentages: number[];
}

export interface GenreCooccurrenceData {
  genres?: string[];  // List of genre names in order
  matrix?: number[][];  // NxN co-occurrence matrix
  genre_pairs: string[][];
  counts: number[];
  percentages: number[];
}

export interface ModelPerformanceData {
  f1_score: number;
  precision: number;
  recall: number;
  per_genre_metrics: Record<string, {
    precision?: number;
    recall?: number;
    f1?: number;
    support?: number;
  }>;
}

export interface WordFrequencyData {
  genre: string;
  top_words: Array<{
    word: string;
    frequency: number;
  }>;
}

export interface FeatureAnalysisData {
  feature_importance: Array<{
    feature: string;
    importance: number;
  }>;
  correlations: Array<{
    genre1: string;
    genre2: string;
    correlation: number;
  }>;
}

/**
 * Predict genres from dialogue text
 */
export async function predictGenre(dialogue: string): Promise<PredictResponse> {
  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ dialogue }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
    throw new Error(error.detail || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

/**
 * Get research overview
 */
export async function getResearchOverview(): Promise<ResearchOverview> {
  const response = await fetch(`${API_BASE_URL}/research/overview`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

/**
 * Get genre distribution data
 */
export async function getGenreDistribution(): Promise<GenreDistributionData> {
  const response = await fetch(`${API_BASE_URL}/research/genre-distribution`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

/**
 * Get genre co-occurrence data
 */
export async function getGenreCooccurrence(): Promise<GenreCooccurrenceData> {
  const response = await fetch(`${API_BASE_URL}/research/genre-cooccurrence`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

/**
 * Get model performance data
 */
export async function getModelPerformance(): Promise<ModelPerformanceData> {
  const response = await fetch(`${API_BASE_URL}/research/model-performance`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

/**
 * Get word frequencies for a specific genre
 */
export async function getWordFrequencies(genre: string): Promise<WordFrequencyData> {
  const response = await fetch(`${API_BASE_URL}/research/word-frequencies/${genre}`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

/**
 * Get feature analysis data
 */
export async function getFeatureAnalysis(): Promise<FeatureAnalysisData> {
  const response = await fetch(`${API_BASE_URL}/research/features-analysis`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
}

