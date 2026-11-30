import Icon from "@/components/ui/Icon";

interface ToastProps {
  /** ظاهر ولا لأ */
  visible: boolean;
  message: string;
  icon?: string;
}

/** إشعار صغير في أسفل الشاشة (هنستخدمه بعدين في الإعدادات والجدول) */
export default function Toast({
  visible,
  message,
  icon = "check_circle",
}: ToastProps) {
  // TODO(logic): الإظهار لمدة 3.5 ثانية ثم الإخفاء تلقائياً
  return (
    <div
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
      className={`fixed bottom-6 left-4 right-4 sm:right-auto sm:left-6 z-[70] flex items-center gap-3 bg-inverse-surface text-inverse-on-surface px-space-md py-3 rounded-xl shadow-2xl transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "translate-y-24 opacity-0 pointer-events-none"
      }`}
    >
      <Icon name={icon} className="text-tertiary-fixed text-xl shrink-0" />
      <span className="text-label-md">{message}</span>
    </div>
  );
}
