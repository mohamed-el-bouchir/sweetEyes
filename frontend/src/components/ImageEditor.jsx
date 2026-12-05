import { useId, useRef, useState } from 'react';
import Cropper from 'react-easy-crop';
import {
  ImagePlus,
  Microscope,
  RefreshCw,
  RotateCcw,
  RotateCw,
  Upload,
} from 'lucide-react';
import styles from './ImageEditor.module.css';

const ASPECT_OPTIONS = [
  { id: '1:1', label: '1:1 (224x224)', value: 1 },
  { id: '4:3', label: '4:3', value: 4 / 3 },
  { id: '16:9', label: '16:9', value: 16 / 9 },
];

export default function ImageEditor({
  imageSrc,
  fileName,
  crop,
  zoom,
  rotation,
  aspect,
  isAnalyzing,
  fileError,
  onFileSelected,
  onCropChange,
  onZoomChange,
  onRotationChange,
  onAspectChange,
  onCropComplete,
  onResetEdits,
  onAnalyze,
}) {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputId = useId();
  const zoomInputId = useId();

  const triggerFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelected(file);
    }
    event.target.value = '';
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragOver(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onFileSelected(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const rotateCounterClockwise = () => {
    onRotationChange((prev) => (prev - 90 + 360) % 360);
  };

  const rotateClockwise = () => {
    onRotationChange((prev) => (prev + 90) % 360);
  };

  return (
    <section className={styles.wrapper} aria-labelledby="editor-heading">
      <div className={styles.headerRow}>
        <h2 id="editor-heading" className={styles.sectionTitle}>
          1. Préparation de l&apos;image
        </h2>
        {fileName && (
          <span className={styles.fileMeta} aria-label="Fichier sélectionné">
            {fileName} ({rotation}°)
          </span>
        )}
      </div>

      <input
        ref={fileInputRef}
        id={fileInputId}
        type="file"
        accept="image/*"
        className="visually-hidden"
        onChange={handleFileInputChange}
      />

      {fileError && (
        <div role="alert" className={styles.validationError}>
          {fileError}
        </div>
      )}

      {!imageSrc ? (
        <div
          className={`${styles.dropzone} ${
            isDragOver ? styles.dropzoneActive : ''
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <span className={styles.dropzoneIcon} aria-hidden="true">
            <ImagePlus size={28} />
          </span>
          <p className={styles.dropzoneText}>
            Sélectionnez ou déposez une image du fond d&apos;œil (JPEG, PNG ou
            WebP) pour la recadrer, l&apos;orienter et l&apos;analyser.
          </p>
          <button
            type="button"
            className={styles.uploadButton}
            onClick={triggerFilePicker}
          >
            <Upload size={18} aria-hidden="true" />
            Importer une image du fond d&apos;œil
          </button>
        </div>
      ) : (
        <>
          <div
            className={styles.stage}
            role="region"
            aria-label="Éditeur interactif de recadrage du fond d'œil"
          >
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              rotation={rotation}
              aspect={aspect}
              onCropChange={onCropChange}
              onZoomChange={onZoomChange}
              onCropComplete={onCropComplete}
            />
          </div>

          <div className={styles.controlsGrid}>
            <div className={styles.controlGroup}>
              <span className={styles.controlLabel}>
                Rotation (pas de 90°)
              </span>
              <div className={styles.buttonRow}>
                <button
                  type="button"
                  className={styles.toolButton}
                  onClick={rotateCounterClockwise}
                  disabled={isAnalyzing}
                  aria-label="Pivoter de 90 degrés dans le sens antihoraire"
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  -90°
                </button>
                <button
                  type="button"
                  className={styles.toolButton}
                  onClick={rotateClockwise}
                  disabled={isAnalyzing}
                  aria-label="Pivoter de 90 degrés dans le sens horaire"
                >
                  <RotateCw size={16} aria-hidden="true" />
                  +90°
                </button>
              </div>
            </div>

            <div className={styles.controlGroup}>
              <span className={styles.controlLabel}>Format de recadrage</span>
              <div
                className={styles.buttonRow}
                role="group"
                aria-label="Format de recadrage"
              >
                {ASPECT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`${styles.toolButton} ${
                      aspect === opt.value ? styles.toolButtonActive : ''
                    }`}
                    onClick={() => onAspectChange(opt.value)}
                    disabled={isAnalyzing}
                    aria-pressed={aspect === opt.value}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.controlGroup}>
              <label htmlFor={zoomInputId} className={styles.controlLabel}>
                Zoom ({zoom.toFixed(1)}x)
              </label>
              <input
                id={zoomInputId}
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={zoom}
                onChange={(e) => onZoomChange(Number(e.target.value))}
                disabled={isAnalyzing}
                className={styles.rangeInput}
              />
            </div>
          </div>

          <div className={styles.footerActions}>
            <div className={styles.buttonRow}>
              <button
                type="button"
                className={styles.toolButton}
                onClick={triggerFilePicker}
                disabled={isAnalyzing}
              >
                <Upload size={16} aria-hidden="true" />
                Changer d&apos;image
              </button>
              <button
                type="button"
                className={styles.toolButton}
                onClick={onResetEdits}
                disabled={isAnalyzing}
              >
                <RefreshCw size={16} aria-hidden="true" />
                Réinitialiser
              </button>
            </div>

            <button
              type="button"
              className={styles.analyzeButton}
              onClick={onAnalyze}
              disabled={isAnalyzing}
            >
              <Microscope size={18} aria-hidden="true" />
              {isAnalyzing ? 'Analyse en cours...' : 'Analyser'}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
