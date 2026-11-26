import styles from './dashboard-sidebar.module.css';

export function DashboardPlaceholder({ title = 'Dashboard' }: { title?: string }) {
  return (
    <section className={styles.placeholder} aria-label="Workspace content placeholder">
      <div>
        <p className={styles.placeholderEyebrow}>REDOVA WORKSPACE</p>
        <h1>{title}</h1>
        <p>Workspace content will appear here.</p>
      </div>
    </section>
  );
}
