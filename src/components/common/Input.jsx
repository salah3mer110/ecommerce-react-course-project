function Input({ label, id, rightIcon, className = "", ...props }) {
  return (
    <div className="flex flex-col gap-xs">
      {label && (
        <label
          htmlFor={id}
          className="text-label-sm uppercase text-on-surface-variant"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          className={`w-full rounded-lg border border-transparent bg-surface-container-low px-md py-3 text-body-md text-on-surface outline-none transition-all focus:border-primary focus:ring-4 focus:ring-primary/15 ${rightIcon ? "pr-11" : ""} ${className}`}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 flex text-outline-variant">
            {rightIcon}
          </span>
        )}
      </div>
    </div>
  );
}

export default Input;
