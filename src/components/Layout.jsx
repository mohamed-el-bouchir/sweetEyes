import { Eye } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { MODEL_INFO } from '../config/api';
import styles from './Layout.module.css';

export default function Layout({ children }) {
  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.brand}>
            <span className={styles.brandIcon} aria-hidden="true">
              <Eye size={20} />
            </span>
            <span>Sweet Eyes</span>
          </Link>

          <nav aria-label="Primary">
            <ul className={styles.navList}>
              <li>
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                  }
                >
                  Overview
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/analyze"
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                  }
                >
                  Analyze Image
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" className={styles.main}>
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <p>
            <strong>Sweet Eyes</strong>: {MODEL_INFO.name} ({MODEL_INFO.inputShape}
            , {MODEL_INFO.dataset})
          </p>
          <p>
            Research &amp; educational prototype only. Not validated for
            clinical diagnosis.
          </p>
        </div>
      </footer>
    </div>
  );
}
