import Icon from "@/components/ui/Icon";

const cardClass =
  "relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-md shadow-sm transition-all duration-300 hover:shadow-md";

// بيانات ثابتة للعرض
const live = {
  ticket: "#A-2041",
  turn: "(الدور 7)",
  patient: "محمود فاروق الشناوي",
  elapsed: "مضى 14 دقيقة",
  progress: 77,
};
const attendance = { percent: 91, trend: "+4% عن متوسط الأسبوع" };
const cash = {
  total: "5,850",
  online: "إلكتروني: 3,450 ج.م",
  cash: "كاش: 2,400 ج.م",
};
const avg = { minutes: "18", note: "ضمن النطاق القياسي للعيادة (15-20 د)" };

function LiveVisitCard() {
  return (
    <div className={cardClass}>
      <div className="absolute -left-6 -top-6 w-24 h-24 rounded-full bg-primary/10 blur-xl" />
      <div className="relative flex items-center justify-between gap-2">
        <span className="text-label-sm text-on-surface-variant">
          الحالة المباشرة الآن
        </span>
        <span className="shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-container/15 text-tertiary text-label-sm font-semibold">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary" />
          </span>
          كشف نشط
        </span>
      </div>
      <div className="relative mt-space-sm flex items-baseline gap-2">
        <span className="text-headline-xl text-primary">{live.ticket}</span>
        <span className="text-label-md text-on-surface-variant">
          {live.turn}
        </span>
      </div>
      <div className="relative mt-1 flex flex-wrap items-center justify-between gap-x-2 text-label-sm text-on-surface-variant">
        <span>{live.patient}</span>
        <span className="text-primary font-semibold">{live.elapsed}</span>
      </div>
      <div className="relative mt-space-sm w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
        <div
          className="bg-primary h-full rounded-full"
          style={{ width: `${live.progress}%` }}
        />
      </div>
    </div>
  );
}

function AttendanceCard() {
  return (
    <div className={`${cardClass} flex items-center justify-between gap-2`}>
      <div className="flex flex-col">
        <span className="text-label-sm text-on-surface-variant">
          نسبة الالتزام بالحضور
        </span>
        <span className="text-headline-lg text-on-surface mt-1">
          {attendance.percent}%
        </span>
        <span className="text-label-sm text-tertiary flex items-center gap-1 mt-0.5">
          <Icon name="trending_up" className="text-sm" />
          {attendance.trend}
        </span>
      </div>

      {/* مقياس دائري: SVG */}
      <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
        <svg
          className="w-full h-full -rotate-90"
          viewBox="0 0 36 36"
          aria-hidden="true"
        >
          <path
            className="text-surface-container-high"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
          />
          <path
            className="text-primary"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="currentColor"
            strokeDasharray={`${attendance.percent}, 100`}
            strokeLinecap="round"
            strokeWidth="3.5"
          />
        </svg>
        <Icon name="how_to_reg" className="absolute text-primary text-xl" />
      </div>
    </div>
  );
}

function CashCard() {
  return (
    <div className={`${cardClass} flex flex-col justify-between`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-label-sm text-on-surface-variant">
          المتحصلات النقدية اليوم
        </span>
        <div className="w-8 h-8 rounded-lg bg-secondary-container/40 flex items-center justify-center text-secondary shrink-0">
          <Icon name="payments" className="text-lg" />
        </div>
      </div>
      <div className="my-1 flex items-baseline gap-1.5">
        <span className="text-headline-lg text-on-surface">{cash.total}</span>
        <span className="text-label-sm text-on-surface-variant font-bold">
          ج.م
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-2 text-label-sm text-on-surface-variant bg-surface-container-low px-2 py-1 rounded-lg">
        <span>{cash.online}</span>
        <span>{cash.cash}</span>
      </div>
    </div>
  );
}

function AvgTimeCard() {
  return (
    <div className={`${cardClass} flex flex-col justify-between`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-label-sm text-on-surface-variant">
          متوسط وقت الكشف
        </span>
        <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary shrink-0">
          <Icon name="timer" className="text-lg" />
        </div>
      </div>
      <div className="my-1 flex items-baseline gap-1">
        <span className="text-headline-lg text-on-surface">{avg.minutes}</span>
        <span className="text-label-md text-on-surface-variant">
          دقيقة / مريض
        </span>
      </div>
      <div className="flex items-center gap-1.5 text-label-sm text-on-surface-variant">
        <Icon name="check_circle" className="text-xs text-primary shrink-0" />
        <span>{avg.note}</span>
      </div>
    </div>
  );
}

/** موزاييك الإحصائيات أعلى الصفحة */
export default function TodayStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md">
      <LiveVisitCard />
      <AttendanceCard />
      <CashCard />
      <AvgTimeCard />
    </div>
  );
}
