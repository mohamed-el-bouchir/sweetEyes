import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Cpu,
  ListChecks,
  ScanEye,
} from 'lucide-react';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { MODEL_INFO } from '../config/api';
import { DR_GRADES } from '../constants/drGrades';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  useEffect(() => {
    document.title = 'Overview | Sweet Eyes';
  }, []);

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-heading">
        <span className={styles.badge}>
          <ScanEye size={16} aria-hidden="true" />
          Retinal Screening Support
        </span>

        <h1 id="hero-heading" className={styles.heroTitle}>
          Diabetic Retinopathy Assessment with Sweet Eyes
        </h1>

        <p className={styles.heroLead}>
          Sweet Eyes helps clinicians and researchers quickly prepare retinal
          fundus photographs and obtain an automated 5-class diabetic
          retinopathy severity grade using a pre-trained{' '}
          <strong>{MODEL_INFO.name}</strong> model.
        </p>

        <div className={styles.actions}>
          <Link to="/analyze" className={styles.ctaButton}>
            Get Started
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <div className={styles.grid}>
        <section className={styles.card} aria-labelledby="about-dr-heading">
          <h2 id="about-dr-heading" className={styles.cardTitle}>
            <Activity size={20} className={styles.cardIcon} aria-hidden="true" />
            What Is Diabetic Retinopathy?
          </h2>
          <p className={styles.metaText}>
            Diabetic retinopathy (DR) is a diabetes-related microvascular
            complication affecting the retina. Early detection through regular
            fundus examination is critical to preventing vision impairment.
          </p>
          <ul className={styles.gradeList}>
            {Object.values(DR_GRADES).map((item) => (
              <li key={item.grade} className={styles.gradeItem}>
                <span className={styles.gradeNum}>{item.grade}</span>
                <span>
                  <strong>{item.label}:</strong> {item.fullTitle.split(': ')[1]}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.card} aria-labelledby="how-to-heading">
          <h2 id="how-to-heading" className={styles.cardTitle}>
            <ListChecks
              size={20}
              className={styles.cardIcon}
              aria-hidden="true"
            />
            How to Use the Tool
          </h2>
          <ol className={styles.stepList}>
            <li>
              <strong>Upload a fundus image:</strong> Select a retinal
              photograph (JPEG, PNG, or WebP) from your device.
            </li>
            <li>
              <strong>Crop &amp; rotate:</strong> Frame the retinal field of
              view and adjust orientation in 90-degree increments.
            </li>
            <li>
              <strong>Analyze &amp; review:</strong> Submit the prepared image to
              receive the predicted DR grade (0 to 4) and confidence score.
            </li>
          </ol>
        </section>

        <section className={styles.card} aria-labelledby="model-info-heading">
          <h2 id="model-info-heading" className={styles.cardTitle}>
            <Cpu size={20} className={styles.cardIcon} aria-hidden="true" />
            Model Specifications
          </h2>
          <p className={styles.metaText}>
            Designed for fast inference on standardized retinal imagery:
          </p>
          <ul className={styles.gradeList}>
            <li className={styles.gradeItem}>
              <strong>Architecture:</strong> {MODEL_INFO.name}
            </li>
            <li className={styles.gradeItem}>
              <strong>Input Tensor:</strong> {MODEL_INFO.inputShape}
            </li>
            <li className={styles.gradeItem}>
              <strong>Output:</strong> {MODEL_INFO.outputClasses}
            </li>
            <li className={styles.gradeItem}>
              <strong>Training Data:</strong> {MODEL_INFO.dataset}
            </li>
          </ul>
        </section>
      </div>

      <DisclaimerBanner />
    </div>
  );
}
