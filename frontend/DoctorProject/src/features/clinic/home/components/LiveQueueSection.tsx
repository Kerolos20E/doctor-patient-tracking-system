import Icon from "@/components/ui/Icon";
import {
  actionStyle,
  amountStyle,
  kindStyle,
  rows,
  type LiveAction,
  type LiveRow,
} from "../liveQueueModel";

// TODO(logic): الاختيار الحالي للفلتر
const activeFilter = "all";

const filters = [
  { id: "all", label: "الكل (18)" },
  { id: "waiting", label: "في الانتظار (5)" },
  { id: "done", label: "مكتمل (6)" },
  { id: "absent", label: "لم يصل (7)" },
];

const legend = [
  { dot: "bg-emerald-500", label: "بالكشف الآن" },
  { dot: "bg-secondary", label: "التالي" },
  { dot: "bg-amber-500", label: "بالانتظار" },
  { dot: "bg-outline-variant", label: "لم يحضر" },
];

const columns = [
  "رقم الدور",
  "اسم المريض والبيانات",
  "نوع الكشف",
  "الحالة والموقع",
  "المعاملة المالية",
];

const actionBase =
  "inline-flex items-center gap-1 rounded-lg text-label-sm transition-all";

/** أزرار إجراءات الصف */
function LiveActions({ actions }: { actions: LiveAction[] }) {
  // TODO(logic): onClick لكل زرار
  // TODO(routing): "كتابة الروشتة" بتودي لصفحة محرر الروشتة
  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-1.5">
      {actions.map((kind) => {
        const a = actionStyle[kind];
        const content = (
          <>
            <Icon name={a.icon} className={a.label ? "text-base" : "text-lg"} />
            {a.label && <span>{a.label}</span>}
          </>
        );
        if (a.isLink) {
          return (
            <a key={kind} href="#" className={`${actionBase} ${a.className}`}>
              {content}
            </a>
          );
        }
        return (
          <button
            key={kind}
            type="button"
            title={a.title}
            aria-label={a.title ?? a.label}
            className={`${actionBase} ${a.className}`}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}

function StatusPill({ row }: { row: LiveRow }) {
  const s = kindStyle[row.kind];
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full text-label-sm ${s.pill}`}
    >
      {s.dot && <span className={`h-2 w-2 rounded-full shrink-0 ${s.dot}`} />}
      {s.icon && <Icon name={s.icon} className="text-sm text-emerald-600" />}
      {row.statusLabel}
    </span>
  );
}

function Avatar({ row }: { row: LiveRow }) {
  return (
    <div
      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0 ${
        kindStyle[row.kind].avatar
      }`}
    >
      {row.initials}
    </div>
  );
}

/** قسم طابور اليوم: عنوان + بحث وفلاتر + جدول (xl+) أو كروت + مفتاح الألوان */
export default function LiveQueueSection() {
  // TODO(logic): البحث، الفلترة، الترقيم
  return (
    <section className="bg-surface-container-lowest rounded-xl shadow-sm p-4 sm:p-space-lg flex flex-col gap-space-md">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
        <div className="flex items-center gap-space-sm">
          <div className="p-2 rounded-xl bg-surface-container text-primary shrink-0">
            <Icon name="format_list_numbered_rtl" className="text-2xl" />
          </div>
          <div>
            <h2 className="text-headline-sm text-on-surface">
              طابور كشوفات وحجوزات اليوم
            </h2>
            <p className="text-label-sm text-on-surface-variant">
              محدث تلقائياً لحظة بلحظة مع مكتب الاستقبال وبوابة المريض
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-space-sm w-full lg:w-auto min-w-0">
          <div className="relative sm:w-64">
            <Icon
              name="search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant text-xl"
            />
            <input
              type="text"
              aria-label="بحث في الطابور"
              placeholder="بحث بالاسم أو رقم الهاتف..."
              className="w-full h-11 pr-10 pl-3 rounded-xl bg-surface-container-low text-on-surface text-body-sm focus:outline-hidden focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-surface-container-low text-on-surface-variant text-label-sm overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {filters.map((f) => {
              const isActive = f.id === activeFilter;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={isActive}
                  className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg ${
                    isActive
                      ? "bg-surface-container-lowest text-primary shadow-sm font-bold"
                      : "hover:text-on-surface"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* جدول (من 1280px) */}
      <div className="hidden xl:block overflow-x-auto">
        <table className="w-full min-w-[900px] text-start text-body-sm">
          <thead>
            <tr className="bg-surface-container-low text-on-surface-variant text-label-md">
              {columns.map((c) => (
                <th key={c} className="p-3.5 text-start font-semibold">
                  {c}
                </th>
              ))}
              <th className="p-3.5 text-center font-semibold">إجراءات سريعة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container">
            {rows.map((r) => {
              const s = kindStyle[r.kind];
              return (
                <tr key={r.turn} className={`transition-colors ${s.row}`}>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-xl font-bold ${s.turn}`}
                    >
                      {r.turn}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <Avatar row={r} />
                      <div className="flex flex-col">
                        <span className="text-label-md font-bold text-on-surface">
                          {r.name}
                        </span>
                        <span
                          className="text-label-sm text-on-surface-variant"
                          dir="ltr"
                        >
                          {r.phone}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface text-label-sm">
                      {r.visitType}
                    </span>
                  </td>
                  <td className="p-4">
                    <StatusPill row={r} />
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col">
                      <span
                        className={`text-label-md font-bold ${
                          amountStyle[r.amountTone]
                        }`}
                      >
                        {r.amount}
                      </span>
                      <span
                        className={`text-label-sm font-semibold ${r.paymentNoteClass}`}
                      >
                        {r.paymentNote}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <LiveActions actions={r.actions} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* كروت (تحت 1280px) */}
      <div className="xl:hidden flex flex-col gap-space-sm">
        {rows.map((r) => {
          const s = kindStyle[r.kind];
          return (
            <div
              key={r.turn}
              className={`p-space-md rounded-xl flex flex-col gap-3 bg-surface-container-low/40 ${s.row}`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-xl font-bold shrink-0 ${s.turn}`}
                >
                  {r.turn}
                </span>
                <Avatar row={r} />
                <div className="flex flex-col min-w-0">
                  <span className="text-label-md font-bold text-on-surface">
                    {r.name}
                  </span>
                  <span
                    className="text-label-sm text-on-surface-variant"
                    dir="ltr"
                  >
                    {r.phone}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface text-label-sm">
                  {r.visitType}
                </span>
                <StatusPill row={r} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-surface-container">
                <div className="flex flex-col">
                  <span
                    className={`text-label-md font-bold ${
                      amountStyle[r.amountTone]
                    }`}
                  >
                    {r.amount}
                  </span>
                  <span
                    className={`text-label-sm font-semibold ${r.paymentNoteClass}`}
                  >
                    {r.paymentNote}
                  </span>
                </div>
                <LiveActions actions={r.actions} />
              </div>
            </div>
          );
        })}
      </div>

      {/* مفتاح الألوان + الترقيم */}
      <div className="pt-space-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-space-sm text-on-surface-variant text-label-sm">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          {legend.map((l) => (
            <span key={l.label} className="flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${l.dot}`} />
              {l.label}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span>عرض 1 إلى 5 من إجمالي 18 حجز</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled
              aria-label="الصفحة السابقة"
              className="p-1.5 rounded-lg bg-surface-container text-on-surface-variant hover:bg-surface-container-high disabled:opacity-40"
            >
              <Icon name="chevron_right" className="text-sm" />
            </button>
            <button
              type="button"
              aria-label="الصفحة التالية"
              className="p-1.5 rounded-lg bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
            >
              <Icon name="chevron_left" className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
