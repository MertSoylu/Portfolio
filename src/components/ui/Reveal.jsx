/**
 * Reveal — the single motion primitive for the site. Content is always visible;
 * browsers with scroll-driven animations add a small rise as it enters (see
 * `.reveal` in index.css). `as` picks the element (div, section, h2, a, ...).
 */
const Reveal = ({
  as: Tag = 'div',
  children,
  delay: _delay,
  y: _y,
  once: _once,
  className = '',
  ...rest
}) => (
  <Tag className={`reveal ${className}`} {...rest}>
    {children}
  </Tag>
);

export default Reveal;
