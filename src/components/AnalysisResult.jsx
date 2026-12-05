import {
  AlertCircle,
  CheckCircle2,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { getGradeInfo } from '../constants/drGrades';
import styles from './AnalysisResult.module.css';

const SEVERITY_CLASS = {
  none: styles.severityNone,
  low: styles.severityLow,
  moderate: styles.severityModerate,
  high: styles.severityHigh,
  critical: styles.severityCritical,
};

function SeverityIcon({ severity }) {
  if (severity === 'none') {
    return <CheckCircle2 size={22} aria-hidden="true" />;
  }
  if (severity === 'low') {
    return <Info size={22} aria-hidden="true" />;
  }
  return <ShieldAlert size={22} aria-hidden="true" />;
}

function formatConfidencePercent(confidence) {
  const numeric = Number(confidence);
  if (Number.isNaN(numeric)) {
    return 0;
  }
  const percent = numeric <= 1 ? numeric * 100 : numeric;
  return Math.min(100, Math.max(0, percent));
}

export default function AnalysisResult({ isLoading, error, result }) {
  const gradeInfo = result ? getGradeInfo(result.grade) : null;
  const confidencePct = result
    ? formatConfidencePercent(result.confidence)
    : 0;

  return (
    <section className={styles.card} aria-labelledby="results-heading">
      <h2 id="results-heading" className={styles.sectionTitle}>
        2. Assessment Result
      </h2>

      {isLoading && (
        <div className={styles.loadingBox} role="status" aria-live="polite">
          <span className={styles.spinner} aria-hidden="true" />
          <span>Sending processed fundus image to EfficientNet-B0...</span>
        </div>
      )}

      {!isLoading && error && (
        <div className={styles.errorBox} role="alert">
          <AlertCircle size={20} className={styles.errorIcon} aria-hidden="true" />
          <div>
            <p className={styles.errorTitle}>Analysis Unavailable</p>
            <p>{error}</p>
          </div>
        </div>
      )}

      {!isLoading && !error && result && gradeInfo && (
        <div
          className={`${styles.resultBox} ${
            SEVERITY_CLASS[gradeInfo.severity] || ''
          }`}
          role="region"
          aria-live="polite"
          aria-label="Prediction result"
        >
          <div className={styles.gradeHeader}>
            <span className={styles.gradeBadge}>
              <SeverityIcon severity={gradeInfo.severity} />
              <span>
                {gradeInfo.fullTitle} ({gradeInfo.label})
              </span>
            </span>
            <span className={styles.confidencePill}>
              Confidence: {confidencePct.toFixed(1)}%
            </span>
          </div>

          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-label="Model confidence"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(confidencePct)}
          >
            <div
              className={styles.progressFill}
              style={{ inlineSize: `${confidencePct}%` }}
            />
          </div>

          <p className={styles.description}>{gradeInfo.description}</p>
        </div>
      )}

      {!isLoading && !error && result && !gradeInfo && (
        <div className={styles.errorBox} role="alert">
          <AlertCircle size={20} className={styles.errorIcon} aria-hidden="true" />
          <div>
            <p className={styles.errorTitle}>Unexpected Grade Value</p>
            <p>
              Received grade &ldquo;{String(result.grade)}&rdquo;, expected a
              value between 0 and 4.
            </p>
          </div>
        </div>
      )}

      {!isLoading && !error && !result && (
        <p className={styles.placeholder}>
          Upload and prepare a retinal fundus image above, then click{' '}
          <strong>Analyze</strong> to view the predicted diabetic retinopathy
          grade (0 to 4) and confidence score.
        </p>
      )}
    </section>
  );
}
