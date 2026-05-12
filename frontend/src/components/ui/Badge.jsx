import styles from './Badge.module.css';

export default function Badge({ children, color }) {
  return (
    <span className={styles.badge} style={color ? { '--badge-color': color } : undefined}>
      {children}
    </span>
  );
}
