import type { ComponentProps } from "react";

export function Button({ type = "button", className = "", ...props }: ComponentProps<"button">) {
  return <button type={type} className={`rounded border px-3 py-1 ${className}`} {...props} />;
}
