import Icon from "@/components/ui/Icon";

const pages = [1, 2, 3];
const activePage = 1;

/** شريط الترقيم أسفل القايمة */
export default function QueuePagination() {
  // TODO(logic): تغيير الصفحة والأرقام الحقيقية
  return (
    <div className="p-space-md bg-surface-container-low/50 flex flex-col sm:flex-row items-center justify-between gap-space-sm">
      <div className="text-label-sm text-on-surface-variant text-center sm:text-start">
        عرض <span className="font-bold text-on-surface">1 إلى 5</span> من إجمالي{" "}
        <span className="font-bold text-on-surface">18</span> كشف لليوم
      </div>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled
          aria-label="الصفحة السابقة"
          className="p-2 rounded-lg bg-surface-container-lowest text-on-surface-variant disabled:opacity-40 transition-colors"
        >
          <Icon name="chevron_right" className="text-base" />
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            aria-current={p === activePage ? "page" : undefined}
            className={`w-8 h-8 rounded-lg text-label-sm flex items-center justify-center transition-colors ${
              p === activePage
                ? "bg-primary text-on-primary font-bold"
                : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-high"
            }`}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          aria-label="الصفحة التالية"
          className="p-2 rounded-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface transition-colors"
        >
          <Icon name="chevron_left" className="text-base" />
        </button>
      </div>
    </div>
  );
}
