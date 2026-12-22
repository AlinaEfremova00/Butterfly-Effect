import { forwardRef } from 'react';
import { Link } from 'react-router-dom';

/** A button by default, a router link with `to`, or an anchor with `href`. */
const Button = forwardRef(function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  isLoading = false,
  disabled = false,
  className = '',
  type = 'button',
  to,
  href,
  ...props
}, ref) {
  const unavailable = disabled || isLoading;
  const classes = ['button', `button--${variant}`, `button--${size}`, fullWidth && 'button--full', className].filter(Boolean).join(' ');
  const preventWhenDisabled = (event) => {
    if (unavailable) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    props.onClick?.(event);
  };
  const content = <>
    {isLoading ? <span className="button__spinner" aria-hidden="true" /> : leftIcon && <span className="button__icon" aria-hidden="true">{leftIcon}</span>}
    {children}
    {rightIcon && <span className="button__icon" aria-hidden="true">{rightIcon}</span>}
  </>;

  if (to != null || href != null) {
    if (unavailable) {
      return <span className={classes} role="link" aria-disabled="true" aria-busy={isLoading || undefined}>{content}</span>;
    }
    return to != null
      ? <Link {...props} ref={ref} to={to} className={classes} onClick={preventWhenDisabled}>{content}</Link>
      : <a {...props} ref={ref} href={href} className={classes} onClick={preventWhenDisabled}>{content}</a>;
  }
  return <button {...props} ref={ref} type={type} className={classes} disabled={unavailable} aria-busy={isLoading || undefined}>{content}</button>;
});

export { Button };
export default Button;
