// نموذج جدول الطابور المباشر: أنواع + بيانات عينة + جداول ستايل

export type LiveKind = "in-exam" | "next" | "waiting" | "not-arrived";

export type LiveAction =
  | "write-rx"
  | "finish"
  | "call-in"
  | "whatsapp"
  | "history"
  | "reschedule"
  | "notes"
  | "phone";

export interface LiveRow {
  turn: string;
  name: string;
  phone: string;
  initials: string;
  visitType: string;
  kind: LiveKind;
  statusLabel: string;
  amount: string;
  amountTone: "normal" | "free" | "muted";
  paymentNote: string;
  /** لون سطر ملاحظة الدفع */
  paymentNoteClass: string;
  actions: LiveAction[];
}

// ---------- بيانات ثابتة للعرض ----------
export const rows: LiveRow[] = [
  {
    turn: "7",
    name: "محمود فاروق الشناوي",
    phone: "01098765432",
    initials: "مف",
    visitType: "كشف باطنة عامة",
    kind: "in-exam",
    statusLabel: "بالداخل الآن - جاري الفحص",
    amount: "450 ج.م",
    amountTone: "normal",
    paymentNote: "InstaPay (تم التأكيد)",
    paymentNoteClass: "text-primary",
    actions: ["write-rx", "finish"],
  },
  {
    turn: "8",
    name: "كريم دسوقي شحاتة",
    phone: "01223456789",
    initials: "كد",
    visitType: "استشارة تحاليل دورية",
    kind: "next",
    statusLabel: "في الانتظار - التالي بالدور",
    amount: "250 ج.م",
    amountTone: "normal",
    paymentNote: "نقدي (كاش بالاستقبال)",
    paymentNoteClass: "text-secondary",
    actions: ["call-in", "whatsapp"],
  },
  {
    turn: "9",
    name: "فاطمة الزهراء علي",
    phone: "01112233445",
    initials: "فع",
    visitType: "إعادة كشف (متابعة علاج)",
    kind: "waiting",
    statusLabel: "في صالة الانتظار",
    amount: "مجاناً (إعادة 14 يوم)",
    amountTone: "free",
    paymentNote: "كشف سابق 28 أكتوبر",
    paymentNoteClass: "text-on-surface-variant",
    actions: ["history", "reschedule"],
  },
  {
    turn: "10",
    name: "م. أحمد عبد الرازق",
    phone: "01556677889",
    initials: "عر",
    visitType: "كشف جديد (فحص شامل)",
    kind: "waiting",
    statusLabel: "في صالة الانتظار",
    amount: "450 ج.م",
    amountTone: "normal",
    paymentNote: "Vodafone Cash",
    paymentNoteClass: "text-on-surface-variant",
    actions: ["notes"],
  },
  {
    turn: "11",
    name: "نادية إبراهيم حسني",
    phone: "01011447788",
    initials: "نح",
    visitType: "كشف غدد صماء وسكر",
    kind: "not-arrived",
    statusLabel: "لم يصل - تم إرسال واتساب",
    amount: "450 ج.م",
    amountTone: "muted",
    paymentNote: "مؤجل السداد عند الوصول",
    paymentNoteClass: "text-outline",
    actions: ["whatsapp", "phone"],
  },
];

// ---------- جداول الستايل ----------
interface KindStyle {
  row: string;
  turn: string;
  avatar: string;
  pill: string;
  dot?: string;
  icon?: string;
}

export const kindStyle: Record<LiveKind, KindStyle> = {
  "in-exam": {
    row: "bg-primary/5 hover:bg-primary/10",
    turn: "bg-primary text-on-primary shadow-sm",
    avatar: "bg-primary/10 text-primary",
    pill: "bg-emerald-500/15 text-emerald-700 font-bold",
    dot: "bg-emerald-600 animate-pulse",
  },
  next: {
    row: "bg-secondary-container/20 hover:bg-secondary-container/30",
    turn: "bg-secondary text-on-secondary shadow-sm",
    avatar: "bg-secondary-container text-secondary",
    pill: "bg-secondary-container text-secondary font-bold",
    dot: "bg-secondary",
  },
  waiting: {
    row: "hover:bg-surface-container-low",
    turn: "bg-surface-container text-on-surface",
    avatar: "bg-surface-container-high text-on-surface",
    pill: "bg-amber-500/10 text-amber-700 font-bold",
    dot: "bg-amber-500",
  },
  "not-arrived": {
    row: "hover:bg-surface-container-low opacity-80",
    turn: "bg-surface-container-low text-on-surface-variant",
    avatar: "bg-surface-container-low text-outline",
    pill: "bg-surface-container text-on-surface-variant",
    icon: "outgoing_mail",
  },
};

export const amountStyle: Record<LiveRow["amountTone"], string> = {
  normal: "text-on-surface",
  free: "text-tertiary",
  muted: "text-on-surface-variant",
};

interface ActionStyle {
  icon: string;
  label?: string;
  title?: string;
  className: string;
  isLink?: boolean;
}

export const actionStyle: Record<LiveAction, ActionStyle> = {
  "write-rx": {
    icon: "edit_note",
    label: "كتابة الروشتة",
    isLink: true,
    className:
      "px-3 py-1.5 bg-primary text-on-primary hover:bg-on-primary-fixed-variant",
  },
  finish: {
    icon: "check",
    title: "إنهاء الكشف",
    className:
      "p-1.5 bg-surface-container-high text-tertiary hover:bg-tertiary-container hover:text-on-tertiary",
  },
  "call-in": {
    icon: "login",
    label: "استدعاء للداخل",
    className:
      "px-3 py-1.5 bg-secondary text-on-secondary hover:bg-on-secondary-fixed-variant",
  },
  whatsapp: {
    icon: "chat",
    title: "مراسلة واتساب",
    className:
      "p-1.5 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20",
  },
  history: {
    icon: "history_edu",
    title: "عرض الروشتة السابقة",
    className:
      "p-1.5 bg-surface-container-low text-on-surface-variant hover:text-on-surface",
  },
  reschedule: {
    icon: "edit_calendar",
    title: "تعديل الموعد",
    className:
      "p-1.5 bg-surface-container-low text-on-surface-variant hover:text-on-surface",
  },
  notes: {
    icon: "description",
    title: "ملاحظات المريض",
    className:
      "p-1.5 bg-surface-container-low text-on-surface-variant hover:text-on-surface",
  },
  phone: {
    icon: "call",
    title: "اتصال هاتفي",
    className:
      "p-1.5 bg-surface-container-low text-on-surface-variant hover:text-on-surface",
  },
};
