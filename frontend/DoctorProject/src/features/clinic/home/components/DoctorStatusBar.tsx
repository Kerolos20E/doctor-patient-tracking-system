import Icon from "@/components/ui/Icon";

type DoctorStatus = "present" | "absent" | "vacation";

interface StatusOption {
  id: DoctorStatus;
  label: string;
  /** شكل العلامة قبل النص */
  lead: "ping" | "dot" | "icon";
  /** ستايل الخيار وهو مختار */
  activeClass: string;
}

const options: StatusOption[] = [
  {
    id: "present",
    label: "الدكتورة متواجدة الآن",
    lead: "ping",
    activeClass:
      "bg-surface-container-lowest shadow-sm text-tertiary font-bold",
  },
  {
    id: "absent",
    label: "الدكتورة غير موجودة بالعيادة",
    lead: "dot",
    activeClass:
      "bg-surface-container-lowest shadow-sm text-on-surface font-bold",
  },
  {
    id: "vacation",
    label: "في إجازة رسمية",
    lead: "icon",
    activeClass: "bg-surface-container-lowest shadow-sm text-error font-bold",
  },
];

// TODO(logic): الحالة المختارة تتحول لـ useState، والشارة تظهر لما تبقى "إجازة"
const activeStatus: DoctorStatus = "present";
const showVacationRange = false;

/** شريط التحكم بحالة تواجد الطبيبة */
export default function DoctorStatusBar() {
  return (
    <section className="bg-surface-container-lowest rounded-xl shadow-sm p-space-md flex flex-col xl:flex-row items-start xl:items-center justify-between gap-space-md">
      <div className="flex items-center gap-space-sm">
        <div className="p-2.5 rounded-xl bg-surface-container-low text-primary flex items-center justify-center shrink-0">
          <Icon name="toggle_on" filled className="text-2xl" />
        </div>
        <div className="flex flex-col">
          <span className="text-headline-sm text-on-surface">
            حالة تواجد الطبيبة بالعيادة
          </span>
          <span className="text-label-sm text-on-surface-variant">
            التحكم الفوري بحالة شاشات الانتظار وبوابة الحجز للمرضى
          </span>
        </div>
      </div>

      <div
        role="radiogroup"
        aria-label="حالة تواجد الطبيبة"
        className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-surface-container-low w-full xl:w-auto"
      >
        {options.map((o) => {
          const isActive = o.id === activeStatus;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              className={`flex-1 sm:flex-none flex items-center justify-center sm:justify-start gap-2 px-space-md py-2.5 rounded-lg transition-all text-label-md ${
                isActive
                  ? o.activeClass
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
            >
              {o.lead === "ping" && (
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary-fixed opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-tertiary" />
                </span>
              )}
              {o.lead === "dot" && (
                <span className="h-2.5 w-2.5 rounded-full bg-outline-variant" />
              )}
              {o.lead === "icon" && (
                <Icon name="event_busy" className="text-base text-error" />
              )}
              <span>{o.label}</span>
            </button>
          );
        })}
      </div>

      {showVacationRange && (
        <div className="flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-lg bg-error-container text-on-error-container text-label-sm">
          <Icon name="date_range" className="text-sm" />
          <span>
            محدد من: <strong>الأحد 10 نوفمبر</strong> إلى{" "}
            <strong>الخميس 14 نوفمبر 2024</strong>
          </span>
          <button type="button" className="underline hover:text-error">
            تعديل التاريخ
          </button>
        </div>
      )}
    </section>
  );
}
