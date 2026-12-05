import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import DisclaimerBanner from '../components/DisclaimerBanner';
import { MODEL_INFO } from '../config/api';
import { DR_GRADES } from '../constants/drGrades';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  useEffect(() => {
    document.title = 'Présentation | Sweet Eyes';
  }, []);

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            Aide au dépistage ophtalmologique
          </span>

          <h1 id="hero-heading" className={styles.heroTitle}>
            Évaluation de la rétinopathie diabétique avec Sweet Eyes
          </h1>

          <p className={styles.heroLead}>
            Sweet Eyes permet de préparer des photographies du fond d&apos;œil et
            d&apos;obtenir une classification automatisée en 5 stades de
            sévérité de la rétinopathie diabétique grâce à un modèle pré-entraîné{' '}
            <strong>{MODEL_INFO.name}</strong>.
          </p>

          <div className={styles.actions}>
            <Link to="/analyze" className={styles.ctaButton}>
              Commencer
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside className={styles.scalePanel} aria-labelledby="scale-heading">
          <h2 id="scale-heading" className={styles.scaleTitle}>
            Échelle de sévérité (5 classes)
          </h2>
          <ul className={styles.gradeList}>
            {Object.values(DR_GRADES).map((item) => (
              <li key={item.grade} className={styles.gradeItem}>
                <span
                  className={`${styles.gradeDot} ${styles[`dot${item.grade}`]}`}
                  aria-hidden="true"
                />
                <span className={styles.gradeNum}>S{item.grade}</span>
                <span>
                  <strong>{item.label}</strong> ({item.fullTitle.split(' : ')[1]})
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <div className={styles.editorialGrid}>
        <section className={styles.section} aria-labelledby="how-to-heading">
          <h2 id="how-to-heading" className={styles.sectionTitle}>
            Fonctionnement de l&apos;outil
          </h2>
          <p className={styles.sectionIntro}>
            La rétinopathie diabétique est une complication microvasculaire du
            diabète dont le dépistage précoce par examen du fond d&apos;œil est
            essentiel pour prévenir la perte de vision.
          </p>
          <ol className={styles.stepList}>
            <li className={styles.stepItem}>
              <span className={styles.stepIndex}>01</span>
              <span className={styles.stepBody}>
                <strong>Importer une image :</strong> Sélectionnez une
                photographie rétinienne (JPEG, PNG ou WebP) depuis votre poste.
              </span>
            </li>
            <li className={styles.stepItem}>
              <span className={styles.stepIndex}>02</span>
              <span className={styles.stepBody}>
                <strong>Recadrer et orienter :</strong> Ajustez la zone
                d&apos;intérêt et effectuez une rotation par pas de 90 degrés.
              </span>
            </li>
            <li className={styles.stepItem}>
              <span className={styles.stepIndex}>03</span>
              <span className={styles.stepBody}>
                <strong>Lancer l&apos;analyse :</strong> Soumettez l&apos;image
                préparée pour consulter le stade prédit (0 à 4) et le score de
                confiance.
              </span>
            </li>
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="model-info-heading">
          <h2 id="model-info-heading" className={styles.sectionTitle}>
            Spécifications du modèle
          </h2>
          <p className={styles.sectionIntro}>
            Paramètres d&apos;inférence pour l&apos;analyse standardisée
            d&apos;images du fond d&apos;œil :
          </p>
          <table className={styles.specTable}>
            <caption className="visually-hidden">
              Spécifications du modèle EfficientNet-B0
            </caption>
            <tbody>
              <tr>
                <th scope="row">Architecture</th>
                <td>{MODEL_INFO.name}</td>
              </tr>
              <tr>
                <th scope="row">Tenseur d&apos;entrée</th>
                <td>{MODEL_INFO.inputShape}</td>
              </tr>
              <tr>
                <th scope="row">Sortie</th>
                <td>{MODEL_INFO.outputClasses}</td>
              </tr>
              <tr>
                <th scope="row">Jeu d&apos;entraînement</th>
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
