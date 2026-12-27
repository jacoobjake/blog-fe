import type { ReactNode } from "react";

type AuthCardProps = {
  title: string;
  description?: ReactNode;
  children?: ReactNode;
};

export default function AuthCard({
  title,
  description,
  children,
}: AuthCardProps) {
  return (
    <div className="flex w-full max-w-[420px] flex-col gap-4.5 rounded-[28px] border border-border bg-surface px-7 pb-5 pt-8">
      <h1 className="font-serif text-[32px] font-bold leading-tight">{title}</h1>
      {description && <p className="text-[15px] text-muted">{description}</p>}
      {children}
    </div>
  );
}
