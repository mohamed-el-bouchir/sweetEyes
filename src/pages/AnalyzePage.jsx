import { useCallback, useEffect, useState } from 'react';
import AnalysisResult from '../components/AnalysisResult';
import DisclaimerBanner from '../components/DisclaimerBanner';
import ImageEditor from '../components/ImageEditor';
import { ENDPOINTS } from '../config/api';
import { predictRetinopathy } from '../services/predictionService';
import { getCroppedRotatedBlob } from '../utils/imageProcessing';
import styles from './AnalyzePage.module.css';

export default function AnalyzePage() {
  const [imageSrc, setImageSrc] = useState(null);
  const [fileName, setFileName] = useState('');
  const [fileError, setFileError] = useState('');

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [aspect, setAspect] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState('');
  const [result, setResult] = useState(null);

  useEffect(() => {
    document.title = 'Analyze Image | Sweet Eyes';
  }, []);

  useEffect(() => {
    return () => {
      if (imageSrc) {
        URL.revokeObjectURL(imageSrc);
      }
    };
  }, [imageSrc]);

  const handleFileSelected = (file) => {
    if (!file.type || !file.type.startsWith('image/')) {
      setFileError(
        'Invalid file type. Please select an image file (JPEG, PNG, or WebP).'
      );
      return;
    }

    setFileError('');
    setAnalysisError('');
    setResult(null);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);

    const objectUrl = URL.createObjectURL(file);
    setImageSrc((prev) => {
      if (prev) {
        URL.revokeObjectURL(prev);
      }
      return objectUrl;
    });
    setFileName(file.name);
  };

  const handleCropComplete = useCallback((_, pixels) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const handleResetEdits = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
    setAspect(1);
    setAnalysisError('');
  };

  const handleAnalyze = async () => {
    if (!imageSrc || !croppedAreaPixels) {
      setAnalysisError('Please upload an image and wait for it to load.');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisError('');
    setResult(null);

    try {
      const processedBlob = await getCroppedRotatedBlob(
        imageSrc,
        croppedAreaPixels,
        rotation
      );
      const prediction = await predictRetinopathy(
        processedBlob,
        fileName || 'fundus-processed.jpg'
      );
      setResult(prediction);
    } catch (err) {
      setAnalysisError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred during analysis.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Fundus Image Analysis</h1>
        <p className={styles.pageSubtitle}>
          Upload a retinal fundus photograph, crop and orient the region of
          interest, and submit it for 5-class diabetic retinopathy grading.
        </p>
        <p className={styles.endpointNote}>
          Configured endpoint:{' '}
          <code className={styles.code}>{ENDPOINTS.PREDICT}</code>
        </p>
      </header>

      <ImageEditor
        imageSrc={imageSrc}
        fileName={fileName}
        crop={crop}
        zoom={zoom}
        rotation={rotation}
        aspect={aspect}
        isAnalyzing={isAnalyzing}
        fileError={fileError}
        onFileSelected={handleFileSelected}
        onCropChange={setCrop}
        onZoomChange={setZoom}
        onRotationChange={setRotation}
        onAspectChange={setAspect}
        onCropComplete={handleCropComplete}
        onResetEdits={handleResetEdits}
        onAnalyze={handleAnalyze}
      />

      <AnalysisResult
        isLoading={isAnalyzing}
        error={analysisError}
        result={result}
      />

      <DisclaimerBanner />
    </div>
  );
}
