import type { ReactNode } from 'react';

interface LoginCardProps {
  children: ReactNode;
}

/** الكارت الأبيض في نص الصفحة + الشريط الملون العلوي */
export default function LoginCard({ children }: LoginCardProps) {
  return (
    <div className="relative overflow-hidden w-full max-w-[620px] bg-surface-container-lowest rounded-xl shadow-xl shadow-primary/5 flex flex-col gap-space-lg p-5 sm:p-10">
      <div className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-l from-primary-container via-primary to-secondary" />
      {children}
    </div>
  );
}