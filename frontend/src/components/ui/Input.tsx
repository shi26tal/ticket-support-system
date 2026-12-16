
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  helperText?: string;
};

const Input = ({
  label,
  error,
  helperText,
  id,
  className = "",
  ...props
}: InputProps) => {
  return (
    <div className="w-full space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-heading"
      >
        {label}
      </label>

      <input
        id={id}
        className={`
          w-full rounded-lg border bg-white px-4 py-3 text-sm text-heading
          placeholder:text-muted
          outline-none transition-all duration-200
          focus:border-brand focus:ring-2 focus:ring-brand/10
          disabled:cursor-not-allowed disabled:bg-background disabled:opacity-60
          ${error ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "border-border"}
          ${className}
        `}
        {...props}
      />

      {error && (
        <p className="text-xs text-red-500">
          {error}
        </p>
      )}

      {!error && helperText && (
        <p className="text-xs text-muted">
          {helperText}
        </p>
      )}
    </div>
  );
};

export default Input;
