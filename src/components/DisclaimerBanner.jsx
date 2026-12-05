import { AlertTriangle } from 'lucide-react';
import styles from './DisclaimerBanner.module.css';

export default function DisclaimerBanner() {
  return (
    <aside className={styles.banner} aria-label="Clinical disclaimer">
      <AlertTriangle size={20} className={styles.icon} aria-hidden="true" />
      <div>
        <p className={styles.title}>Clinical Disclaimer</p>
        <p>
          Sweet Eyes is an assistive research tool powered by an{' '}
          <strong>EfficientNet-B0</strong> model and is{' '}
          <strong>not validated for clinical diagnosis</strong>. All automated
          predictions must be reviewed by a qualified ophthalmologist or
          healthcare professional.
        </p>
      </div>
    </aside>
  );
}
