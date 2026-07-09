function Card({
  children,
  className = "",
  hover = true,
  padding = "lg",
  onClick,
}) {
  const paddingClasses = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      onClick={onClick}
      className={`
        bg-white
        rounded-3xl
        border
        border-slate-200
        shadow-lg
        transition-all
        duration-300
        ${
          hover
            ? "hover:-translate-y-2 hover:shadow-2xl hover:border-blue-200"
            : ""
        }
        ${paddingClasses[padding]}
        ${onClick ? "cursor-pointer" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

export default Card;