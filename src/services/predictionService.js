import { ENDPOINTS } from '../config/api';

/**
 * Sends a processed fundus image to the FastAPI /predict endpoint.
 * Expects JSON response: { grade: number, confidence: number }
 *
 * @param {Blob|File} imageBlob - Cropped and rotated image ready for inference.
 * @param {string} [filename='fundus-processed.jpg'] - Filename for multipart upload.
 * @returns {Promise<{ grade: number, confidence: number }>}
 */
export async function predictRetinopathy(
  imageBlob,
  filename = 'fundus-processed.jpg'
) {
  if (!imageBlob) {
    throw new Error('Please select and prepare a fundus image before analyzing.');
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
      `Unable to reach the analysis service at ${ENDPOINTS.PREDICT}. Please ensure the FastAPI backend is running.`
    );
  }

  if (!response.ok) {
    let detail = '';
    try {
      const errorBody = await response.json();
      detail = errorBody?.detail || errorBody?.message || '';
    } catch {
      // Ignore non-JSON error body
    }
    throw new Error(
      detail
        ? `Analysis failed (${response.status}): ${detail}`
        : `Analysis service returned an error (HTTP ${response.status}).`
    );
  }

  const data = await response.json();

  if (
    typeof data?.grade !== 'number' ||
    typeof data?.confidence !== 'number'
  ) {
    throw new Error(
      'Unexpected response format from the analysis service. Expected { grade, confidence }.'
    );
  }

  return {
    grade: data.grade,
    confidence: data.confidence,
  };
}
