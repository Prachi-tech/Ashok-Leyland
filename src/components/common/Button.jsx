function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  onClick,
  className = "",
}) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-[#003B73] text-white hover:bg-[#0056A6] hover:-translate-y-1 focus:ring-[#003B73]",

    secondary:
      "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 focus:ring-slate-400",

    success:
      "bg-green-600 text-white hover:bg-green-700 focus:ring-green-600",

    danger:
      "bg-red-600 text-white hover:bg-red-700 focus:ring-red-600",

    outline:
      "border-2 border-[#003B73] text-[#003B73] hover:bg-[#003B73] hover:text-white focus:ring-[#003B73]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",

    md: "px-6 py-3 text-base",

    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`
        ${baseClasses}
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default Button;