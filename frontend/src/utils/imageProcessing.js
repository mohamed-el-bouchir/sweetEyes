const OUTPUT_SIZE = 224;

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
 * Applique la rotation, le recadrage carré (avec marge/padding si la zone dépasse
 * l'image) et redimensionne à 224x224 px avant export en Blob JPEG.
 *
 * @param {string} imageSrc - URL source.
 * @param {{ x: number, y: number, width: number, height: number }} pixelCrop - Zone de recadrage en pixels.
 * @param {number} [rotation=0] - Rotation en degrés (0, 90, 180, 270).
 * @param {string} [paddingHex='#000000'] - Couleur de remplissage pour le padding (#000000 ou #ffffff).
 * @returns {Promise<Blob>}
 */
export async function getCroppedRotatedBlob(
  imageSrc,
  pixelCrop,
  rotation = 0,
  paddingHex = '#000000'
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

  const srcX = Math.round(pixelCrop.x);
  const srcY = Math.round(pixelCrop.y);
  const srcW = Math.max(1, Math.round(pixelCrop.width));
  const srcH = Math.max(1, Math.round(pixelCrop.height));

  const croppedCanvas = document.createElement('canvas');
  const croppedCtx = croppedCanvas.getContext('2d');

  if (!croppedCtx) {
    throw new Error('Le contexte Canvas 2D est indisponible dans ce navigateur.');
  }

  croppedCanvas.width = OUTPUT_SIZE;
  croppedCanvas.height = OUTPUT_SIZE;
  croppedCtx.imageSmoothingEnabled = true;
  croppedCtx.imageSmoothingQuality = 'high';

  // Remplir le fond avec la couleur de padding choisie
  croppedCtx.fillStyle = paddingHex;
  croppedCtx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

  // Calculer l'intersection entre la zone de recadrage et l'image pivotée
  const ix1 = Math.max(0, srcX);
  const iy1 = Math.max(0, srcY);
  const ix2 = Math.min(canvas.width, srcX + srcW);
  const iy2 = Math.min(canvas.height, srcY + srcH);

  if (ix2 > ix1 && iy2 > iy1) {
    const iw = ix2 - ix1;
    const ih = iy2 - iy1;
    const scaleX = OUTPUT_SIZE / srcW;
    const scaleY = OUTPUT_SIZE / srcH;
    const dx = (ix1 - srcX) * scaleX;
    const dy = (iy1 - srcY) * scaleY;
    const dw = iw * scaleX;
    const dh = ih * scaleY;

    croppedCtx.drawImage(canvas, ix1, iy1, iw, ih, dx, dy, dw, dh);
  }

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
