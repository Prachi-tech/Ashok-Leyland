function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  required = false,
  disabled = false,
  className = "",
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && (
        <label className="text-sm font-semibold text-slate-700">
          {label}
          {required && (
            <span className="text-red-500 ml-1">*</span>
          )}
        </label>
      )}

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className="
          w-full
          rounded-xl
          border
          border-slate-300
          px-4
          py-3
          text-slate-700
          placeholder:text-slate-400
          outline-none
          transition-all
          duration-300
          focus:border-[#003B73]
          focus:ring-2
          focus:ring-blue-100
          disabled:bg-slate-100
        "
      />
    </div>
  );
}

export default Input;