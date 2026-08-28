const tones = {
  primary: "bg-primary-container/20 text-on-primary-container",
  error: "bg-error-container text-on-error-container",
  neutral: "bg-secondary-container text-on-secondary-container",
};

function Badge({ tone = "primary", className = "", children }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-sm py-1 text-label-sm uppercase tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;
