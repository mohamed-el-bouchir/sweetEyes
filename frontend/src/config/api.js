/**
 * Configuration centralisée de l'API.
 * Modifiez REACT_APP_API_URL dans .env pour pointer vers le service FastAPI
 * sans modifier le code de l'application.
 */
const rawBaseUrl =
  import.meta.env.REACT_APP_API_URL || 'http://localhost:8000';

export const API_BASE_URL = rawBaseUrl.replace(/\/+$/, '');

export const ENDPOINTS = {
  PREDICT: `${API_BASE_URL}/predict`,
};

export const MODEL_INFO = {
  name: 'EfficientNet-B0',
  inputShape: '224 x 224 x 3 RVB',
  outputClasses: 'Softmax 5 classes (Stades 0 à 4)',
  dataset: 'APTOS-2019 Blindness Detection',
};
