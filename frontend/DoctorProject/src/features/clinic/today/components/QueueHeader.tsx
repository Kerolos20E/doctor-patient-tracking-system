import Icon from "@/components/ui/Icon";

// TODO(logic): true لما المستخدم يضغط "تصدير كشف"
const isExportOpen = false;

/** عنوان الصفحة + الأزرار الرئيسية + قايمة التصدير */
export default function QueueHeader() {
  // TODO(logic): فتح نافذة الحجز الطارئ، الإرسال الجماعي، التصدير
  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
      <div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-6 bg-primary rounded-full shrink-0" />
          <h1 className="text-headline-lg-mobile md:text-headline-lg text-on-surface">
            كشوفات وحجوزات اليوم والتنظيم الإداري
          </h1>
        </div>
        <p className="text-body-sm text-on-surface-variant mt-1">
          تنظيم الطابور اللحظي، تدقيق المدفوعات، وتسريع استدعاء المرضى لعيادة
          الباطنة والغدد
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-space-sm">
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 px-space-md h-12 rounded-xl bg-primary text-on-primary text-label-md hover:bg-primary-container transition-all shadow-sm active:scale-95"
        >
          <Icon name="person_add" className="text-xl" />
          <span>إضافة حجز طارئ بالعيادة</span>
        </button>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 px-space-md h-12 rounded-xl bg-surface-container-low text-secondary hover:bg-surface-container-high text-label-md transition-all active:scale-95"
        >
          <Icon name="send_to_mobile" className="text-xl text-tertiary" />
          <span>إرسال تنبيه جماعي (واتساب)</span>
        </button>

        <div className="relative inline-block">
          <button
            type="button"
            aria-haspopup="menu"
            aria-expanded={isExportOpen}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 h-12 rounded-xl bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high text-label-md transition-all"
          >
            <Icon name="file_download" className="text-lg" />
            <span>تصدير كشف</span>
            <Icon name="expand_more" className="text-sm" />
          </button>
          {isExportOpen && (
            <div
              role="menu"
              className="absolute right-0 lg:right-auto lg:left-0 mt-2 w-48 rounded-xl bg-surface-container-lowest shadow-xl p-1 z-30 ring-1 ring-black/5"
            >
              <button
                type="button"
                role="menuitem"
                className="w-full flex items-center gap-2 px-3 py-2 text-start rounded-lg hover:bg-surface-container-low text-on-surface text-label-sm"
              >
                <Icon name="picture_as_pdf" className="text-error text-base" />
                <span>تحميل كشف اليوم PDF</span>
              </button>
              <button
                type="button"
                role="menuitem"
                className="w-full flex items-center gap-2 px-3 py-2 text-start rounded-lg hover:bg-surface-container-low text-on-surface text-label-sm"
              >
                <Icon name="table_view" className="text-tertiary text-base" />
                <span>تصدير Excel (XLSX)</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
