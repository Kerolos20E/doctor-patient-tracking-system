import Icon from "@/components/ui/Icon";

/** بانر إشعار واتساب الآلي (قابل للإغلاق) */
export default function LiveAlertBanner() {
  // TODO(logic): زرار الإغلاق يخفي البانر
  return (
    <div
      role="status"
      className="flex items-start sm:items-center justify-between gap-space-md p-space-md bg-secondary-container text-on-secondary-container rounded-xl shadow-md"
    >
      <div className="flex items-start sm:items-center gap-space-sm min-w-0">
        <div className="p-2 rounded-xl bg-surface-container-lowest/80 text-primary shrink-0">
          <Icon name="mark_chat_unread" className="text-xl" />
        </div>
        <div className="flex flex-col min-w-0">
          <span className="text-label-md font-bold">
            إشعار نظام واتساب الآلي للعيادة
          </span>
          <span className="text-body-sm">
            تم إشعار المريض رقم <strong>#8 (كريم دسوقي)</strong> تلقائياً عبر
            الواتساب بالاقتراب من دوره (متبقي مريض واحد).
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span className="hidden sm:inline-block whitespace-nowrap text-label-sm bg-surface-container-lowest/70 px-2.5 py-1 rounded-full text-secondary">
          منذ دقيقة
        </span>
        <button
          type="button"
          aria-label="إغلاق الإشعار"
          className="p-1 rounded-lg hover:bg-surface-container-lowest/60 text-on-secondary-container"
        >
          <Icon name="close" className="text-base" />
        </button>
      </div>
    </div>
  );
}
