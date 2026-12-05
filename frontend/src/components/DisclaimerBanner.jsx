import { AlertTriangle } from 'lucide-react';
import styles from './DisclaimerBanner.module.css';

export default function DisclaimerBanner() {
  return (
    <aside className={styles.banner} aria-label="Avertissement clinique">
      <AlertTriangle size={20} className={styles.icon} aria-hidden="true" />
      <div>
        <p className={styles.title}>Avertissement clinique</p>
        <p>
          Sweet Eyes est un outil d&apos;aide à la recherche reposant sur un
          modèle <strong>EfficientNet-B0</strong> et n&apos;est{' '}
          <strong>pas validé pour le diagnostic clinique</strong>. Toute
          prédiction automatisée doit être vérifiée par un ophtalmologue ou un
          professionnel de santé qualifié.
        </p>
      </div>
    </aside>
  );
}
