"use client";

import { cn } from "@/lib/utils";

export function ConfirmSubmit({
  action,
  fields,
  children,
  className,
  confirmText = "确定要执行这个操作吗？",
}: {
  action: (formData: FormData) => void | Promise<void>;
  fields: Record<string, string>;
  children: React.ReactNode;
  className?: string;
  confirmText?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(confirmText)) event.preventDefault();
      }}
      className={cn("inline", className)}
    >
      {Object.entries(fields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      {children}
    </form>
  );
}
