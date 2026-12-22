import { forwardRef } from 'react';

const Card = forwardRef(function Card({
  as: Component = 'div',
  children,
  variant = 'default',
  padding = 'md',
  interactive = false,
  className = '',
  ...props
}, ref) {
  const classes = ['card', `card--${variant}`, `card--padding-${padding}`, interactive && 'card--interactive', className].filter(Boolean).join(' ');
  return <Component {...props} ref={ref} className={classes}>{children}</Component>;
});

export { Card };
export default Card;
