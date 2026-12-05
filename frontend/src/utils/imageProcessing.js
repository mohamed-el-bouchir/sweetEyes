/**
 * Charge un élément Image depuis une URL ou une object URL.
 * @param {string} url
 * @returns {Promise<HTMLImageElement>}
 */
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener('load', () => resolve(image));
    image.addEventListener('error', () =>
      reject(new Error("Impossible de charger l'image sélectionnée."))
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
 * Applique la rotation et les coordonnées de recadrage en pixels et renvoie un Blob JPEG.
 *
 * @param {string} imageSrc - URL source.
 * @param {{ x: number, y: number, width: number, height: number }} pixelCrop - Zone de recadrage en pixels.
 * @param {number} rotation - Rotation en degrés (0, 90, 180, 270).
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
    throw new Error('Le contexte Canvas 2D est indisponible dans ce navigateur.');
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
    throw new Error('Le contexte Canvas 2D est indisponible dans ce navigateur.');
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
          reject(new Error("Impossible d'exporter l'image modifiée."));
          return;
        }
        resolve(blob);
      },
      'image/jpeg',
      0.92
    );
  });
}
