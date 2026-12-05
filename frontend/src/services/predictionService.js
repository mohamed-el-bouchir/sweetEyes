import { ENDPOINTS } from '../config/api';

/**
 * Envoie une image du fond d'œil préparée vers l'endpoint FastAPI /predict.
 * Réponse JSON attendue : { grade: number, confidence: number }
 *
 * @param {Blob|File} imageBlob - Image recadrée et orientée prête pour l'inférence.
 * @param {string} [filename='fundus-processed.jpg'] - Nom du fichier pour l'envoi multipart.
 * @returns {Promise<{ grade: number, confidence: number }>}
 */
export async function predictRetinopathy(
  imageBlob,
  filename = 'fundus-processed.jpg'
) {
  if (!imageBlob) {
    throw new Error(
      "Veuillez sélectionner et préparer une image du fond d'œil avant de lancer l'analyse."
    );
  }

  const formData = new FormData();
  const file =
    imageBlob instanceof File
      ? imageBlob
      : new File([imageBlob], filename, {
          type: imageBlob.type || 'image/jpeg',
        });

  formData.append('image', file);

  let response;
  try {
    response = await fetch(ENDPOINTS.PREDICT, {
      method: 'POST',
      body: formData,
    });
  } catch {
    throw new Error(
      `Impossible de joindre le service d'analyse à l'adresse ${ENDPOINTS.PREDICT}. Veuillez vérifier que le backend FastAPI est démarré.`
    );
  }

  if (!response.ok) {
    let detail = '';
    try {
      const errorBody = await response.json();
      detail = errorBody?.detail || errorBody?.message || '';
    } catch {
      // Ignorer un corps de réponse non JSON
    }
    throw new Error(
      detail
        ? `Échec de l'analyse (${response.status}) : ${detail}`
        : `Le service d'analyse a renvoyé une erreur (HTTP ${response.status}).`
    );
  }

  const data = await response.json();

  if (
    typeof data?.grade !== 'number' ||
    typeof data?.confidence !== 'number'
  ) {
    throw new Error(
      "Format de réponse inattendu du service d'analyse. Attendu : { grade, confidence }."
    );
  }

  return {
    grade: data.grade,
    confidence: data.confidence,
  };
}
