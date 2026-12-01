import type { ReactNode } from "react";
import Icon from "@/components/ui/Icon";

interface KpiCardProps {
  title: string;
  icon: string;
  /** ألوان صندوق الأيقونة */
  iconBox: string;
  className?: string;
  children: ReactNode;
}

function KpiCard({
  title,
  icon,
  iconBox,
  className = "",
  children,
}: KpiCardProps) {
  return (
    <div
      className={`bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-label-sm text-on-surface-variant font-bold">
          {title}
        </span>
        <div className={`p-2 rounded-lg shrink-0 ${iconBox}`}>
          <Icon name={icon} className="text-xl" />
        </div>
      </div>
      {children}
    </div>
  );
}

/** صندوق صغير فيه صفوف (اسم: قيمة) */
function BreakdownBox({
  rows,
  small = false,
}: {
  rows: [string, string][];
  small?: boolean;
}) {
  return (
    <div
      className={`mt-3 bg-surface-container-low rounded-lg p-2 flex flex-col gap-1 text-on-surface-variant ${
        small ? "text-[11px]" : "text-label-sm"
      }`}
    >
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="flex flex-wrap items-center justify-between gap-x-2"
        >
          <span>{label}</span>
          <strong className="text-on-surface">{value}</strong>
        </div>
      ))}
    </div>
  );
}

// بيانات ثابتة للعرض
const visitTypes: [string, string][] = [
  ["كشف جديد", "12"],
  ["إعادة فحص", "4"],
  ["استشارة طارئة", "2"],
];
const waitingNumbers = ["#8", "#9", "#10", "#11", "#12"];
const revenueRows: [string, string][] = [
  ["نقدي (كاش):", "4,500 ج.م"],
  ["Vodafone Cash:", "1,500 ج.م"],
  ["InstaPay:", "1,200 ج.م"],
];
const completed = { count: 6, total: 18, percent: 33.3 };

/** صف مؤشرات اليوم الخمسة */
export default function KpiTiles() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5 gap-space-md">
      <KpiCard
        title="إجمالي حجوزات اليوم"
        icon="calendar_today"
        iconBox="bg-surface-container-low text-primary"
      >
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-headline-xl text-on-surface font-black">
            18
          </span>
          <span className="text-label-sm text-on-surface-variant">مريض</span>
        </div>
        <BreakdownBox rows={visitTypes} />
      </KpiCard>

      <KpiCard
        title="تم الكشف عليهم"
        icon="task_alt"
        iconBox="bg-tertiary-container/15 text-tertiary"
      >
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-headline-xl text-tertiary font-black">
            {completed.count}
          </span>
          <span className="text-label-sm text-on-surface-variant">
            مرضى مكتملين
          </span>
        </div>
        <div className="mt-3">
          <div className="w-full bg-surface-container-high rounded-full h-2 overflow-hidden">
            <div
              className="bg-tertiary h-2 rounded-full"
              style={{ width: `${completed.percent}%` }}
            />
          </div>
          <div className="flex justify-between text-label-sm text-on-surface-variant mt-1.5">
            <span>نسبة الإنجاز</span>
            <span className="font-bold text-tertiary">
              {completed.percent}%
            </span>
          </div>
        </div>
      </KpiCard>

      <KpiCard
        title="في غرفة الانتظار الآن"
        icon="chair"
        iconBox="bg-secondary-container/30 text-secondary"
      >
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-headline-xl text-secondary font-black">5</span>
          <span className="text-label-sm text-on-surface-variant">
            حاضرون بالعيادة
          </span>
        </div>
        <div className="mt-3 flex items-center gap-1 flex-wrap">
          <span className="text-label-sm text-on-surface-variant">
            الأرقام:
          </span>
          {waitingNumbers.map((n) => (
            <span
              key={n}
              className="px-1.5 py-0.5 rounded bg-secondary-container/40 text-secondary font-bold text-xs"
            >
              {n}
            </span>
          ))}
        </div>
      </KpiCard>

      <KpiCard
        title="لم يصل بعد"
        icon="schedule"
        iconBox="bg-surface-container-low text-outline"
      >
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-headline-xl text-outline font-black">7</span>
          <span className="text-label-sm text-on-surface-variant">
            متبقي في الطريق
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 text-on-surface-variant text-label-sm">
          <span className="flex items-center gap-1">
            <Icon name="done_all" className="text-sm text-emerald-600" />
            <span>أرسلت تنبيهات</span>
          </span>
          <span className="font-bold text-on-surface">5 / 7</span>
        </div>
      </KpiCard>

      <KpiCard
        title="إيراد اليوم المحصل"
        icon="payments"
        iconBox="bg-primary-container/20 text-primary"
        className="sm:col-span-2 lg:col-span-2 2xl:col-span-1"
      >
        <div className="mt-2 flex items-baseline gap-1">
          <span className="text-headline-lg text-primary font-black">
            7,200
          </span>
          <span className="text-label-sm text-on-surface-variant font-bold">
            ج.م
          </span>
        </div>
        <BreakdownBox rows={revenueRows} small />
      </KpiCard>
    </section>
  );
}
