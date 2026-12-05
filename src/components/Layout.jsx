import { Eye, LayoutDashboard, ScanLine } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { MODEL_INFO } from '../config/api';
import styles from './Layout.module.css';

export default function Layout({ children }) {
  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <aside className={styles.sidebar} aria-label="Workspace navigation">
        <div className={styles.sidebarTop}>
          <Link to="/" className={styles.brand}>
            <span className={styles.brandIcon} aria-hidden="true">
              <Eye size={18} />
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
                  <LayoutDashboard size={17} aria-hidden="true" />
                  <span>Overview</span>
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/analyze"
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                  }
                >
                  <ScanLine size={17} aria-hidden="true" />
                  <span>Analyze Image</span>
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>

        <div className={styles.sidebarMeta}>
          <span className={styles.sidebarMetaTitle}>{MODEL_INFO.name}</span>
          <span>{MODEL_INFO.inputShape}</span>
          <span>{MODEL_INFO.dataset}</span>
        </div>
      </aside>

      <div className={styles.contentColumn}>
        <main id="main-content" className={styles.main}>
          {children}
        </main>

        <footer className={styles.footer}>
          <span>Sweet Eyes Retinal Screening Interface</span>
          <span>Research prototype. Not validated for clinical diagnosis.</span>
        </footer>
      </div>
    </div>
  );
}
