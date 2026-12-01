import Icon from "@/components/ui/Icon";

interface QuickAction {
  icon: string;
  label: string;
  hint: string;
  /** ستايل الزرار */
  className: string;
  iconClass: string;
}

// بيانات ثابتة للعرض
const current = {
  number: 7,
  visitType: "كشف باطنة جديد",
  enteredAt: "وقت الدخول: 06:15 م (منذ 14 دقيقة)",
  name: "أ. محمود فاروق الشناوي",
  phone: "01098765432",
  age: "48 سنة",
  payment: "مدفوع: InstaPay (450 ج.م)",
};

const actions: QuickAction[] = [
  {
    icon: "volume_up",
    label: "نداء التالي (#8)",
    hint: "مفتاح Space أو N",
    className:
      "bg-tertiary text-on-tertiary hover:bg-on-tertiary-fixed-variant shadow-sm",
    iconClass: "group-hover:scale-110",
  },
  {
    icon: "notifications_active",
    label: "إعادة النداء (Ding)",
    hint: "مفتاح R",
    className:
      "bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed",
    iconClass: "group-hover:rotate-12",
  },
  {
    icon: "fast_forward",
    label: "تخطي المريض",
    hint: "مفتاح S",
    className:
      "bg-surface-container text-on-surface-variant hover:bg-surface-container-high",
    iconClass: "text-outline",
  },
  {
    icon: "check_circle",
    label: "إنهاء الكشف وتم",
    hint: "مفتاح Enter",
    className:
      "bg-surface-container-high text-on-surface hover:bg-primary-container/20 hover:text-primary",
    iconClass: "text-primary",
  },
];

/** مركز التحكم بالدور المباشر: المريض الحالي + الإجراءات السريعة + تغيير الرقم يدوياً */
export default function QueueCommandCenter() {
  // TODO(logic): النداء، إعادة النداء (صوت)، التخطي، الإنهاء، اختصارات الكيبورد، تطبيق الرقم اليدوي
  // TODO(routing): "فتح الروشتة الحالية" بتودي لصفحة كتابة الروشتة
  return (
    <div className="relative overflow-hidden bg-surface-container-lowest rounded-xl shadow-sm p-4 sm:p-space-lg flex flex-col gap-space-md">
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary-container/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="p-2 rounded-xl bg-primary text-on-primary shrink-0">
            <Icon name="stream" className="text-xl" />
          </span>
          <div>
            <h2 className="text-headline-sm text-on-surface">
              مركز التحكم بالدور المباشر
            </h2>
            <p className="text-label-sm text-on-surface-variant">
              إدارة وتوجيه شاشات استدعاء المرضى بغرفة الكشف فورياً
            </p>
          </div>
        </div>
        <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 text-label-sm font-bold">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          بث مباشر لشاشات الصالة
        </span>
      </div>

      {/* المريض الحالي */}
      <div className="relative p-4 sm:p-space-lg bg-surface-container-low rounded-xl flex flex-col 2xl:flex-row 2xl:items-center justify-between gap-space-lg">
        <div className="flex flex-col sm:flex-row sm:items-center gap-space-md">
          <div className="flex flex-col items-center justify-center w-28 h-28 rounded-xl bg-primary text-on-primary shadow-lg shrink-0 self-center sm:self-auto">
            <span className="text-label-sm opacity-90">رقم الكشف</span>
            <span className="text-[54px] font-black leading-none my-1">
              {current.number}
            </span>
            <span className="text-label-sm opacity-80">بالداخل الآن</span>
          </div>

          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="px-2.5 py-0.5 rounded-full bg-primary-container/20 text-primary text-label-sm font-bold">
                {current.visitType}
              </span>
              <span className="text-on-surface-variant text-label-sm">
                {current.enteredAt}
              </span>
            </div>
            <h3 className="text-headline-md text-on-surface font-bold">
              {current.name}
            </h3>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-on-surface-variant text-body-sm">
              <span className="flex items-center gap-1">
                <Icon name="phone_iphone" className="text-sm" />
                <span dir="ltr">{current.phone}</span>
              </span>
              <span className="flex items-center gap-1">
                <Icon name="cake" className="text-sm" />
                <span>{current.age}</span>
              </span>
              <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                <Icon name="check_circle" className="text-sm" />
                <span>{current.payment}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row 2xl:flex-col gap-2 w-full 2xl:w-auto shrink-0">
          <a
            href="#"
            className="flex-1 flex items-center justify-center gap-2 px-space-md py-3 rounded-xl bg-primary text-on-primary text-label-md hover:bg-on-primary-fixed-variant transition-all shadow-sm"
          >
            <Icon name="prescriptions" className="text-xl" />
            <span>فتح الروشتة الحالية (AI Editor)</span>
          </a>
          <button
            type="button"
            className="flex-1 flex items-center justify-center gap-2 px-space-md py-2.5 rounded-xl bg-surface-container text-on-surface-variant text-label-sm hover:bg-surface-container-high transition-all"
          >
            <Icon name="folder_shared" className="text-base" />
            <span>الملف الطبي والتحاليل السابقة</span>
          </button>
        </div>
      </div>

      {/* الإجراءات السريعة */}
      <div className="relative flex flex-col gap-space-sm">
        <span className="text-label-sm text-on-surface-variant font-bold">
          الإجراءات السريعة واختصارات لوحة المفاتيح:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-4 gap-space-sm">
          {actions.map((a) => (
            <button
              key={a.label}
              type="button"
              className={`group flex flex-col items-center justify-center p-3 rounded-xl transition-all ${a.className}`}
            >
              <span className="flex items-center gap-1.5">
                <Icon
                  name={a.icon}
                  className={`text-xl transition-transform ${a.iconClass}`}
                />
                <span className="text-label-md font-bold">{a.label}</span>
              </span>
              <span className="text-[11px] opacity-80 mt-0.5">{a.hint}</span>
            </button>
          ))}
        </div>
      </div>

      {/* تغيير الرقم يدوياً */}
      <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm bg-surface-container-low/70 p-3 rounded-xl">
        <div className="flex items-center gap-2">
          <Icon name="pin" className="text-primary text-base" />
          <span className="text-label-sm text-on-surface-variant">
            تغيير رقم الدور يدوياً للحالات الطارئة:
          </span>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            max={50}
            defaultValue={current.number}
            aria-label="رقم الدور"
            className="w-16 h-9 px-2 text-center rounded-lg bg-surface-container-lowest text-on-surface font-bold text-sm focus:outline-hidden focus:ring-2 focus:ring-primary"
          />
          <button
            type="button"
            className="px-3 py-1.5 rounded-lg bg-primary text-on-primary text-label-sm hover:bg-on-primary-fixed-variant transition-all"
          >
            تطبيق الرقم
          </button>
        </div>
      </div>
    </div>
  );
}
