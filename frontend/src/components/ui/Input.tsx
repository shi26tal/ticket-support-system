
import type { InputHTMLAttributes, ReactNode } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  helperText?: string;
  rightElement?: ReactNode;
};

const Input = ({
  label,
  error,
  helperText,
  rightElement,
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

      <div className="relative">
        <input
          id={id}
          className={`w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-heading placeholder:text-muted outline-none transition-all duration-200 focus:border-brand focus:ring-2 focus:ring-brand/10 disabled:cursor-not-allowed disabled:bg-background disabled:opacity-60 ${
            rightElement ? "pr-11" : ""
          } ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-100"
              : "border-border"
          } ${className}`}
          {...props}
        />

        {rightElement && (
          <div className="absolute inset-y-0 right-3 flex items-center">
            {rightElement}
          </div>
        )}
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}

      {!error && helperText && (
        <p className="text-xs text-muted">{helperText}</p>
      )}
    </div>
  );
};

export default Input;
