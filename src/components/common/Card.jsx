function Card({ className = "", children, ...props }) {
  return (
    <div
      className={`rounded-lg border border-outline-variant bg-surface-container-lowest transition-shadow duration-200 hover:shadow-level2 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
