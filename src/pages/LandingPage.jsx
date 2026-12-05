import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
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
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Ophthalmology Decision Support</span>

          <h1 id="hero-heading" className={styles.heroTitle}>
            Diabetic Retinopathy Assessment with Sweet Eyes
          </h1>

          <p className={styles.heroLead}>
            Sweet Eyes helps clinicians prepare retinal fundus photographs and
            obtain an automated 5-class diabetic retinopathy severity grade
            using a pre-trained <strong>{MODEL_INFO.name}</strong> model.
          </p>

          <div className={styles.actions}>
            <Link to="/analyze" className={styles.ctaButton}>
              Get Started
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside className={styles.scalePanel} aria-labelledby="scale-heading">
          <h2 id="scale-heading" className={styles.scaleTitle}>
            5-Class Severity Scale
          </h2>
          <ul className={styles.gradeList}>
            {Object.values(DR_GRADES).map((item) => (
              <li key={item.grade} className={styles.gradeItem}>
                <span
                  className={`${styles.gradeDot} ${styles[`dot${item.grade}`]}`}
                  aria-hidden="true"
                />
                <span className={styles.gradeNum}>G{item.grade}</span>
                <span>
                  <strong>{item.label}</strong> ({item.fullTitle.split(': ')[1]})
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <div className={styles.editorialGrid}>
        <section className={styles.section} aria-labelledby="how-to-heading">
          <h2 id="how-to-heading" className={styles.sectionTitle}>
            Clinical Workflow
          </h2>
          <p className={styles.sectionIntro}>
            Diabetic retinopathy is a microvascular complication of diabetes
            where timely fundus screening helps prevent vision loss.
          </p>
          <ol className={styles.stepList}>
            <li className={styles.stepItem}>
              <span className={styles.stepIndex}>01</span>
              <span className={styles.stepBody}>
                <strong>Upload a fundus image:</strong> Import a retinal
                photograph (JPEG, PNG, or WebP) from your workstation.
              </span>
            </li>
            <li className={styles.stepItem}>
              <span className={styles.stepIndex}>02</span>
              <span className={styles.stepBody}>
                <strong>Crop &amp; orient:</strong> Frame the retinal field of
                view and rotate in 90-degree increments.
              </span>
            </li>
            <li className={styles.stepItem}>
              <span className={styles.stepIndex}>03</span>
              <span className={styles.stepBody}>
                <strong>Run assessment:</strong> Submit the prepared image to
                view the predicted grade (0 to 4) and confidence score.
              </span>
            </li>
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="model-info-heading">
          <h2 id="model-info-heading" className={styles.sectionTitle}>
            Model Specifications
          </h2>
          <p className={styles.sectionIntro}>
            Inference pipeline parameters for standardized retinal imagery:
          </p>
          <table className={styles.specTable}>
            <caption className="visually-hidden">
              EfficientNet-B0 model specifications
            </caption>
            <tbody>
              <tr>
                <th scope="row">Architecture</th>
                <td>{MODEL_INFO.name}</td>
              </tr>
              <tr>
                <th scope="row">Input Tensor</th>
                <td>{MODEL_INFO.inputShape}</td>
              </tr>
              <tr>
                <th scope="row">Output</th>
                <td>{MODEL_INFO.outputClasses}</td>
              </tr>
              <tr>
                <th scope="row">Training Dataset</th>
                <td>{MODEL_INFO.dataset}</td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>

      <DisclaimerBanner />
    </div>
  );
}
