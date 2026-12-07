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
        2. Résultat de l&apos;évaluation
      </h2>

      {isLoading && (
        <div className={styles.loadingBox} role="status" aria-live="polite">
          <span className={styles.spinner} aria-hidden="true" />
          <span>
            Envoi de l&apos;image préparée vers EfficientNetB0 (fine-tuned)...
          </span>
        </div>
      )}

      {!isLoading && error && (
        <div className={styles.errorBox} role="alert">
          <AlertCircle size={20} className={styles.errorIcon} aria-hidden="true" />
          <div>
            <p className={styles.errorTitle}>Analyse indisponible</p>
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
          aria-label="Résultat de la prédiction"
        >
          <div className={styles.gradeHeader}>
            <span className={styles.gradeBadge}>
              <SeverityIcon severity={gradeInfo.severity} />
              <span>
                {gradeInfo.fullTitle} ({gradeInfo.label})
              </span>
            </span>
            <span className={styles.confidencePill}>
              Confiance : {confidencePct.toFixed(1)} %
            </span>
          </div>

          <div
            className={styles.progressTrack}
            role="progressbar"
            aria-label="Indice de confiance du modèle"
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
            <p className={styles.errorTitle}>Stade inattendu</p>
            <p>
              Valeur reçue : &laquo; {String(result.grade)} &raquo; (attendu :
              un entier entre 0 et 4).
            </p>
          </div>
        </div>
      )}

      {!isLoading && !error && !result && (
        <p className={styles.placeholder}>
          Importez et préparez une image du fond d&apos;œil ci-dessus, puis
          cliquez sur <strong>Analyser</strong> pour afficher le stade de
          rétinopathie diabétique prédit (0 à 4) et son indice de confiance.
        </p>
      )}
    </section>
  );
}
