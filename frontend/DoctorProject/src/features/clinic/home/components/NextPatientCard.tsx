import Icon from "@/components/ui/Icon";

// بيانات ثابتة للعرض
const next = {
  number: "#8",
  initials: "كد",
  name: "كريم دسوقي شحاتة",
  reason: "استشارة قراءة تحاليل سكر وتراكمي",
  arrival: { label: "وقت الحضور للعيادة", value: "06:05 م (منذ 24 د)" },
  payment: { label: "حالة السداد", value: "250 ج.م نقدي" },
  ready: "جاهز وفي صالة الانتظار رقم (A-3)",
  cta: "إدخال كريم دسوقي للعيادة الآن",
};

const triage = [
  [
    ["الضغط", "125/80 mmHg"],
    ["السكر العشوائي", "142 mg/dL"],
  ],
  [
    ["الوزن", "84 كجم"],
    ["الحرارة", "36.8 °C"],
  ],
];

/** كارت المريض التالي بالدور */
export default function NextPatientCard() {
  // TODO(logic): "إدخال للعيادة" بينادي المريض التالي
  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-sm p-4 sm:p-space-lg flex flex-col justify-between gap-space-md">
      <div className="flex flex-col gap-space-md">
        <div className="flex items-center justify-between gap-2">
          <span className="text-label-md text-on-surface font-bold flex items-center gap-1.5">
            <Icon name="person_pin" className="text-primary text-xl" />
            المريض التالي مباشرة بالدور
          </span>
          <span className="shrink-0 px-2 py-0.5 rounded-full bg-secondary-container/40 text-secondary text-label-sm font-bold">
            رقم {next.number}
          </span>
        </div>

        <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-full bg-secondary-container text-secondary flex items-center justify-center font-bold shrink-0">
              {next.initials}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-headline-sm text-on-surface font-bold">
                {next.name}
              </span>
              <span className="text-label-sm text-on-surface-variant">
                {next.reason}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2">
            <div className="bg-surface-container-lowest p-2 rounded-lg">
              <span className="text-on-surface-variant block text-[11px]">
                {next.arrival.label}
              </span>
              <span className="text-label-md text-on-surface font-bold">
                {next.arrival.value}
              </span>
            </div>
            <div className="bg-surface-container-lowest p-2 rounded-lg">
              <span className="text-on-surface-variant block text-[11px]">
                {next.payment.label}
              </span>
              <span className="text-label-md text-emerald-700 font-bold">
                {next.payment.value}
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-800 text-label-sm flex items-center gap-2">
            <Icon
              name="qr_code_2"
              className="text-base text-emerald-600 shrink-0"
            />
            <span>{next.ready}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-label-sm text-on-surface-variant font-bold">
            ملاحظات التمريض الأولية (Triage):
          </span>
          <div className="p-3 rounded-xl bg-surface-container text-on-surface text-[13px] flex flex-col gap-1">
            {triage.map((row, i) => (
              <div
                key={i}
                className="flex flex-wrap items-center justify-between gap-x-3"
              >
                {row.map(([label, value]) => (
                  <span key={label}>
                    {label}: <strong>{value}</strong>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        className="w-full flex items-center justify-center gap-2 px-space-md py-3.5 rounded-xl bg-primary-container text-on-primary-container text-label-md font-bold hover:bg-primary transition-all shadow-sm"
      >
        <Icon name="login" className="text-xl" />
        <span>{next.cta}</span>
      </button>
    </div>
  );
}
