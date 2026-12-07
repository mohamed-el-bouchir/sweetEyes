import { AlertTriangle } from 'lucide-react';
import styles from './DisclaimerBanner.module.css';

export default function DisclaimerBanner() {
  return (
    <aside className={styles.banner} aria-label="Avertissement clinique">
      <AlertTriangle size={20} className={styles.icon} aria-hidden="true" />
      <div>
        <p className={styles.title}>
          Avertissement clinique et limites du modèle
        </p>
        <p>
          Sweet Eyes est un assistant de triage pour le dépistage de la
          rétinopathie diabétique (modèle{' '}
          <strong>EfficientNetB0 fine-tuned</strong>) et n&apos;est{' '}
          <strong>pas un dispositif médical de diagnostic</strong>. Toute
          prédiction doit être validée par un clinicien avant décision. Ce modèle
          n&apos;évalue pas l&apos;œdème maculaire diabétique (OMD), qui requiert
          une imagerie 3D (OCT ou stéréo-photographie), et ses performances hors
          du jeu APTOS 2019 ne sont pas vérifiées.
        </p>
      </div>
    </aside>
  );
}
