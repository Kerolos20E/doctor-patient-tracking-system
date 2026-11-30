import Icon from "@/components/ui/Icon";

// بيانات ثابتة للعرض (TODO(logic): الاختيار الحالي يتحول لـ state)
const activeShift = "all";
const activeStatus = "all";
const hasSearchText = false;

const shifts = [
  { id: "all", label: "اليوم كامل", count: 18 },
  { id: "morning", label: "صباحي 1-5 م", count: 10 },
  { id: "evening", label: "مسائي 6-10 م", count: 8 },
];

const statuses = [
  { id: "all", label: "الكل", count: 18 },
  { id: "waiting", label: "في الانتظار", count: 5, dot: "bg-amber-500" },
  { id: "in-clinic", label: "بالداخل الآن", count: 1, dot: "bg-emerald-500" },
  { id: "completed", label: "تم الكشف", count: 6, dot: "bg-primary" },
  { id: "late", label: "متأخر / لم يصل", count: 4, dot: "bg-amber-600" },
  { id: "canceled", label: "ملغي", count: 2, dot: "bg-error" },
];

/** البحث + تبديل الفترة + أزرار الطابور + شرائح تصفية الحالة */
export default function QueueFilters() {
  // TODO(logic): البحث (value/onChange)، تبديل الفترة، الفلاتر، التحديث، فتح درج إعادة الترتيب
  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-md pt-2">
        <div className="xl:col-span-5 relative">
          <Icon
            name="search"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl"
          />
          <input
            type="text"
            aria-label="بحث في حجوزات اليوم"
            placeholder="ابحث باسم المريض، رقم الحجز (#A-2041)، أو الهاتف (010...)"
            className="w-full h-12 pr-11 pl-10 rounded-xl bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/70 text-body-sm focus:outline-hidden focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 transition-all"
          />
          {hasSearchText && (
            <button
              type="button"
              aria-label="مسح البحث"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
            >
              <Icon name="close" className="text-lg" />
            </button>
          )}
        </div>

        <div className="xl:col-span-4 flex items-stretch bg-surface-container-low p-1 rounded-xl">
          {shifts.map((s) => {
            const isActive = s.id === activeShift;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={isActive}
                className={`flex-1 py-2 px-1 sm:px-2 rounded-lg text-label-sm transition-all flex flex-col sm:flex-row items-center justify-center sm:gap-1 leading-tight ${
                  isActive
                    ? "bg-surface-container-lowest text-primary shadow-sm font-semibold"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <span>{s.label}</span>
                <span>({s.count})</span>
              </button>
            );
          })}
        </div>

        <div className="xl:col-span-3 flex flex-wrap items-center xl:justify-end gap-2">
          <button
            type="button"
            className="flex-1 xl:flex-none justify-center h-12 px-4 rounded-xl bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant flex items-center gap-2 text-label-sm transition-all"
          >
            <Icon name="sync" className="text-lg" />
            <span>تحديث مباشر</span>
          </button>
          <button
            type="button"
            className="flex-1 xl:flex-none justify-center h-12 px-4 rounded-xl bg-surface-container-low hover:bg-surface-container-high text-secondary flex items-center gap-2 text-label-sm font-semibold transition-all"
          >
            <Icon name="swap_vert" className="text-lg" />
            <span>إعادة ترتيب الطابور</span>
          </button>
        </div>
      </div>

      {/* شرائح الفلترة: سكرول أفقي على الشاشات الضيقة */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <span className="shrink-0 whitespace-nowrap text-label-sm text-on-surface-variant ps-1 pe-2">
          تصفية سريعة:
        </span>
        {statuses.map((c) => {
          const isActive = c.id === activeStatus;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={isActive}
              className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-full text-label-sm font-medium transition-all flex items-center gap-1.5 ${
                isActive
                  ? "bg-primary text-on-primary shadow-sm"
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high"
              }`}
            >
              {c.dot && <span className={`w-2 h-2 rounded-full ${c.dot}`} />}
              <span>
                {c.label} ({c.count})
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
