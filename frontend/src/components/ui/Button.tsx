import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant: "primary" | "secondary" | "outline" | "danger" | "ghost"
  size?: "sm" | "md" | "lg";
};

// ...props in function parameters collects remaining properties.
const Button = ({
  children,
  variant,
  size = "md",
  className = "",
  ...props
}: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-light focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

  const variants = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    secondary: "bg-brand-soft text-brand hover:bg-brand-soft/80",
    outline: "border border-border bg-white text-heading hover:bg-background",
    danger: "bg-red-600 text-white hover:bg-red-700",
    ghost: "text-body hover:bg-background hover:text-heading",
  };

  const sizes = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-5 py-3 text-base",
  };

// {...props} -  This passes all remaining properties directly to the actual HTML button.
  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
        {/* label */}
      {children}
    </button>
  );
};

export default Button;
