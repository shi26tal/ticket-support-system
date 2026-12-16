import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  variant: "open" | "progress" | "resolved" | "closed" | "default" | "success" | "danger";
};

const Badge = ({ children, variant }: BadgeProps) => {
  const variants = {
    open: "bg-blue-50 text-blue-700",
    progress: "bg-amber-50 text-amber-700",
    resolved: "bg-emerald-50 text-emerald-700",
    closed: "bg-slate-100 text-slate-600",
    default: "bg-slate-100 text-slate-700",
    success: "bg-green-50 text-green-700",
    danger: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`
        inline-flex items-center rounded-full px-2.5 py-1
        text-xs font-medium
        ${variants[variant]}
      `}
    >
      {children}
    </span>
  );
};

export default Badge;
