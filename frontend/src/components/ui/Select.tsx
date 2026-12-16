import type { SelectHTMLAttributes } from "react";

type SelectOption = {
  label: string;
  value: string;
};

// SelectHTMLAttributes - this gives us standard HTML select properties:
type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
};

const Select = ({
  label,
  error,
  options,
  placeholder,
  id,
  className = "",
  ...props
}: SelectProps) => {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}

      <select
        id={id}
        className={`
          w-full rounded-lg border px-3 py-2.5 text-sm
          outline-none transition
          focus:ring-2 focus:ring-brand-light
          disabled:cursor-not-allowed disabled:bg-slate-100
          ${error ? "border-red-500 focus:ring-red-100" : "border-border"}
          ${className}
        `}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

export default Select;
