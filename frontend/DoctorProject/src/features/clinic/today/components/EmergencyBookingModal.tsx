import Icon from "@/components/ui/Icon";

const inputClass =
  "w-full h-12 px-3.5 rounded-xl bg-surface-container-low text-on-surface text-body-sm focus:outline-hidden focus:ring-2 focus:ring-primary/20";
const labelClass = "block text-label-sm text-on-surface-variant mb-1";

const visitTypes = [
  { value: "new", label: "كشف طارئ (500 ج.م)" },
  { value: "followup", label: "متابعة سريعة (250 ج.م)" },
];

const payMethods = [
  { value: "cash", label: "كاش بالخزينة" },
  { value: "instapay", label: "InstaPay" },
  { value: "vodafone", label: "فودافون كاش" },
];

interface EmergencyBookingModalProps {
  open: boolean;
}

/** نافذة إضافة حجز طارئ بالعيادة */
export default function EmergencyBookingModal({
  open,
}: EmergencyBookingModalProps) {
  if (!open) return null;

  // TODO(logic): onSubmit + preventDefault وغيّر زرار التأكيد لـ type="submit"، وأزرار الإغلاق والإلغاء
  return (
    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="emergency-title"
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface-container-lowest rounded-2xl shadow-2xl p-4 sm:p-space-lg flex flex-col gap-space-md"
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-surface-container">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Icon name="emergency" className="text-xl" />
            </div>
            <h2
              id="emergency-title"
              className="text-headline-sm text-on-surface"
            >
              إضافة حجز طارئ بالعيادة الآن
            </h2>
          </div>
          <button
            type="button"
            aria-label="إغلاق"
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high shrink-0"
          >
            <Icon name="close" className="text-lg" />
          </button>
        </div>

        <form className="flex flex-col gap-space-md">
          <div>
            <label htmlFor="em-name" className={labelClass}>
              اسم المريض ثلاثي *
            </label>
            <input
              id="em-name"
              type="text"
              placeholder="أحمد سعيد عبد الفتاح"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
            <div>
              <label htmlFor="em-phone" className={labelClass}>
                رقم الموبايل *
              </label>
              <input
                id="em-phone"
                type="tel"
                dir="ltr"
                placeholder="01012345678"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="em-age" className={labelClass}>
                السن والنوع *
              </label>
              <div className="flex gap-2">
                <input
                  id="em-age"
                  type="number"
                  placeholder="العمر"
                  className={`${inputClass} min-w-0 flex-1 px-2 text-center`}
                />
                <select
                  aria-label="النوع"
                  className={`${inputClass} min-w-0 flex-1 px-2`}
                >
                  <option value="male">ذكر</option>
                  <option value="female">أنثى</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
            <div>
              <label htmlFor="em-visit" className={labelClass}>
                نوع الكشف
              </label>
              <select id="em-visit" className={inputClass}>
                {visitTypes.map((v) => (
                  <option key={v.value} value={v.value}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="em-pay" className={labelClass}>
                وسيلة التحصيل
              </label>
              <select id="em-pay" className={inputClass}>
                {payMethods.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              className="flex-1 min-h-12 px-3 rounded-xl bg-primary text-on-primary text-label-md font-bold hover:bg-primary-container transition-all"
            >
              تأكيد الحجز وإدراجه بالطابور
            </button>
            <button
              type="button"
              className="px-4 h-12 rounded-xl bg-surface-container-low text-on-surface-variant text-label-md hover:bg-surface-container-high transition-all"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
