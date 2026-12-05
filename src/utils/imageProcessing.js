/**
 * Loads an image element from a URL or object URL.
 * @param {string} url
 * @returns {Promise<HTMLImageElement>}
 */
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener('load', () => resolve(image));
    image.addEventListener('error', () =>
      reject(new Error('Failed to load the selected image for processing.'))
    );
    image.setAttribute('crossOrigin', 'anonymous');
    image.src = url;
  });
}

function degreesToRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function getRotatedBoundingBox(width, height, rotation) {
  const rotRad = degreesToRadians(rotation);
  return {
    width:
      Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
    height:
      Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height),
  };
}

/**
 * Applies rotation and pixel crop coordinates to an image and returns a JPEG Blob.
 *
 * @param {string} imageSrc - Source URL (object URL or data URL).
 * @param {{ x: number, y: number, width: number, height: number }} pixelCrop - Crop rectangle in pixels.
 * @param {number} rotation - Rotation in degrees (e.g. 0, 90, 180, 270).
 * @returns {Promise<Blob>}
 */
export async function getCroppedRotatedBlob(
  imageSrc,
  pixelCrop,
  rotation = 0
) {
  const image = await loadImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('Canvas 2D context is unavailable in this browser.');
  }

  const rotRad = degreesToRadians(rotation);
  const { width: bBoxWidth, height: bBoxHeight } = getRotatedBoundingBox(
    image.width,
    image.height,
    rotation
  );

  canvas.width = Math.round(bBoxWidth);
  canvas.height = Math.round(bBoxHeight);

  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(rotRad);
  ctx.translate(-image.width / 2, -image.height / 2);
  ctx.drawImage(image, 0, 0);

  const cropWidth = Math.max(1, Math.round(pixelCrop.width));
  const cropHeight = Math.max(1, Math.round(pixelCrop.height));

  const croppedCanvas = document.createElement('canvas');
  const croppedCtx = croppedCanvas.getContext('2d');

  if (!croppedCtx) {
    throw new Error('Canvas 2D context is unavailable in this browser.');
  }

  croppedCanvas.width = cropWidth;
  croppedCanvas.height = cropHeight;

  croppedCtx.drawImage(
    canvas,
    Math.round(pixelCrop.x),
    Math.round(pixelCrop.y),
    cropWidth,
    cropHeight,
    0,
    0,
    cropWidth,
    cropHeight
  );

  return new Promise((resolve, reject) => {
    croppedCanvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Could not export the edited image.'));
          return;
        }
        resolve(blob);
      },
      'image/jpeg',
      0.92
    );
  });
}
