// A square-left, round-right button that shows an icon. The label is read aloud and shown on hover.
export default function IconButton({ icon: Icon, label, className = "", ...props }) {
  return (
    <button type="button" className={`icon-btn ${className}`} aria-label={label} title={label} {...props}>
      <Icon aria-hidden="true" />
    </button>
  );
}
