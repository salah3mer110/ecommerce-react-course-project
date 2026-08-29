const base =
  "inline-flex cursor-pointer items-center justify-center rounded-lg px-md py-3 text-body-md font-semibold transition-shadow duration-200 disabled:cursor-not-allowed disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary: "bg-primary text-on-primary hover:shadow-level2",
  secondary:
    "bg-transparent text-on-surface border border-outline-variant hover:shadow-level2",
};

function Button({ variant = "primary", className = "", ...props }) {
  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

export default Button;
