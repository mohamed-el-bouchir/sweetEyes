/**
 * Centralized API configuration.
 * Swap REACT_APP_API_URL in .env to point to the live FastAPI service
 * without modifying application code.
 */
const rawBaseUrl =
  import.meta.env.REACT_APP_API_URL || 'http://localhost:8000';

export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '');

export const ENDPOINTS = {
  PREDICT: `${API_BASE_URL}/predict`,
};

export const MODEL_INFO = {
  name: 'EfficientNet-B0',
  inputShape: '224 x 224 x 3 RGB',
  outputClasses: '5-class softmax (Grades 0 to 4)',
  dataset: 'APTOS-2019 Blindness Detection',
};
