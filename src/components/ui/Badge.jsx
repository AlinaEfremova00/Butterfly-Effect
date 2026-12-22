export function Badge({ children, variant = 'default', icon, className = '', ...props }) {
  return (
    <span {...props} className={['badge', `badge--${variant}`, className].filter(Boolean).join(' ')}>
      {icon && <span className="badge__icon" aria-hidden="true">{icon}</span>}
      {children}
    </span>
  );
}

export default Badge;
