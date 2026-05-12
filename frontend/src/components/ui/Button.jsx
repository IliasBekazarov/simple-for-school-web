import styles from './Button.module.css';

/**
 * variant: 'primary' | 'secondary' | 'outline' | 'ghost'
 * size: 'sm' | 'md' | 'lg'
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  as: Tag = 'button',
  className = '',
  ...props
}) {
  return (
    <Tag
      className={[styles.btn, styles[variant], styles[size], className].join(' ')}
      {...props}
    >
      {children}
    </Tag>
  );
}
