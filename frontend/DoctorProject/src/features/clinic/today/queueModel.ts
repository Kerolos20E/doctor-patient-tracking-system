// الأنواع + بيانات العينة + جداول الستايل لقايمة طابور اليوم.
// الجدول والكروت الاتنين بيقروا من هنا، وبعدين `rows` هتتبدل ببيانات الـ API.

export type VisitStatus =
  | "in-clinic"
  | "waiting"
  | "completed"
  | "late"
  | "canceled";
export type TurnTone = "now" | "next" | "normal";
export type PaymentTone = "paid" | "exempt" | "unpaid";

export type ActionKind =
  | "complete"
  | "prescription"
  | "prescription-issued"
  | "call-primary"
  | "call"
  | "edit"
  | "more"
  | "reminder"
  | "cancel";

export interface QueueRow {
  id: string;
  turn: { label: string; tone: TurnTone };
  name: string;
  age: string;
  gender: string;
  /** تحذير حساسية (اختياري) */
  allergy?: string;
  /** سطر وصف قصير (حالة/سبب الزيارة) */
  note: string;
  phone: string;
  visit: { type: string; price: string; free?: boolean };
  payment: { tone: PaymentTone; label: string; detail?: string };
  status: { kind: VisitStatus; label: string };
  actions: ActionKind[];
}

// ---------- بيانات ثابتة للعرض ----------
export const rows: QueueRow[] = [
  {
    id: "#A-2041",
    turn: { label: "دور 7 (الآن)", tone: "now" },
    name: "محمود فاروق الشناوي",
    age: "42 سنة",
    gender: "ذكر",
    allergy: "حساسية أسبرين",
    note: "سكر نوع ثانٍ",
    phone: "01098765432",
    visit: { type: "كشف جديد باطنة", price: "450 ج.م" },
    payment: {
      tone: "paid",
      label: "مدفوع بالكامل",
      detail: "InstaPay (إيصال #7891)",
    },
    status: { kind: "in-clinic", label: "بالداخل الآن" },
    actions: ["complete", "prescription", "more"],
  },
  {
    id: "#A-2042",
    turn: { label: "دور 8 (التالي)", tone: "next" },
    name: "كريم دسوقي عبد الرحمن",
    age: "31 سنة",
    gender: "ذكر",
    note: "متابعة دهون ثلاثية وغدة",
    phone: "01223456789",
    visit: { type: "استشارة تحاليل", price: "250 ج.م" },
    payment: {
      tone: "paid",
      label: "مدفوع نقدًا",
      detail: "الخزينة (سند #1042)",
    },
    status: { kind: "waiting", label: "في صالة الانتظار" },
    actions: ["call-primary", "edit"],
  },
  {
    id: "#A-2043",
    turn: { label: "دور 9", tone: "normal" },
    name: "سارة حسام الدين فكري",
    age: "27 سنة",
    gender: "أنثى",
    note: "أول زيارة للعيادة",
    phone: "01155443322",
    visit: { type: "كشف باطنة وغدد", price: "450 ج.م" },
    payment: {
      tone: "paid",
      label: "فودافون كاش",
      detail: "رقم التحويل 99210",
    },
    status: { kind: "waiting", label: "في الانتظار" },
    actions: ["call", "more"],
  },
  {
    id: "#A-2044",
    turn: { label: "دور 5", tone: "normal" },
    name: "مروان عماد فهمي",
    age: "54 سنة",
    gender: "ذكر",
    note: "استشارة سكر تراكمي وقدم سكري",
    phone: "01511223344",
    visit: { type: "إعادة كشف (أسبوعية)", price: "مجاني", free: true },
    payment: { tone: "exempt", label: "معفي (إعادة مجانية)" },
    status: { kind: "completed", label: "تم الكشف (1:45 م)" },
    actions: ["prescription-issued"],
  },
  {
    id: "#A-2045",
    turn: { label: "دور 10", tone: "normal" },
    name: "داليا يحيى المنشاوي",
    age: "38 سنة",
    gender: "أنثى",
    note: "موعد مجدول: 02:15 م",
    phone: "01066778899",
    visit: { type: "كشف جديد", price: "450 ج.م" },
    payment: { tone: "unpaid", label: "لم يدفع (عند الوصول)" },
    status: { kind: "late", label: "متأخرة 15 دقيقة" },
    actions: ["reminder", "cancel"],
  },
];

// ---------- جداول الستايل ----------
export const turnStyle: Record<TurnTone, { id: string; badge: string }> = {
  now: {
    id: "text-primary",
    badge: "bg-secondary-container/50 text-on-secondary-container",
  },
  next: { id: "text-on-surface", badge: "bg-amber-500/10 text-amber-700" },
  normal: {
    id: "text-on-surface",
    badge: "bg-surface-container-high text-on-surface-variant",
  },
};

export const paymentStyle: Record<
  PaymentTone,
  { badge: string; icon?: string }
> = {
  paid: { badge: "bg-emerald-500/10 text-emerald-700", icon: "check_circle" },
  exempt: { badge: "bg-surface-container-high text-on-surface-variant" },
  unpaid: { badge: "bg-error-container text-on-error-container" },
};

export const statusStyle: Record<
  VisitStatus,
  { pill: string; dot?: string; icon?: string }
> = {
  "in-clinic": {
    pill: "bg-tertiary-container text-on-tertiary-container shadow-xs animate-pulse",
    dot: "bg-tertiary-fixed",
  },
  waiting: { pill: "bg-amber-500/10 text-amber-800", dot: "bg-amber-500" },
  completed: {
    pill: "bg-surface-container-high text-on-surface-variant",
    icon: "check",
  },
  late: {
    pill: "bg-amber-500/10 text-amber-800",
    dot: "bg-amber-600 animate-pulse",
  },
  // تصميمي: مفيش صف ملغي في الأصل
  canceled: {
    pill: "bg-error-container/60 text-on-error-container",
    dot: "bg-error",
  },
};

/** ستايل الصف/الكارت كله حسب الحالة */
export const rowStyle: Record<VisitStatus, string> = {
  "in-clinic": "bg-secondary-container/10",
  waiting: "",
  completed: "opacity-80",
  late: "",
  canceled: "opacity-70",
};

interface ActionStyle {
  icon: string;
  /** لو مفيش label يبقى زرار أيقونة فقط */
  label?: string;
  title?: string;
  className: string;
  iconClass?: string;
  isLink?: boolean;
}

export const actionStyle: Record<ActionKind, ActionStyle> = {
  complete: {
    icon: "task_alt",
    label: "إنهاء الكشف",
    className:
      "px-3 py-1.5 bg-tertiary text-on-tertiary hover:bg-tertiary-container shadow-xs",
  },
  prescription: {
    icon: "prescriptions",
    label: "الروشتة",
    isLink: true,
    className:
      "px-3 py-1.5 bg-surface-container-high text-primary hover:bg-primary-container hover:text-on-primary-container",
  },
  "prescription-issued": {
    icon: "prescriptions",
    label: "الروشتة الصادرة",
    iconClass: "text-primary",
    className:
      "px-3 py-1.5 bg-surface-container-low hover:bg-surface-container-high text-on-surface",
  },
  "call-primary": {
    icon: "notifications_active",
    label: "استدعاء للداخل",
    className:
      "px-3 py-1.5 bg-primary text-on-primary hover:bg-primary-container shadow-xs",
  },
  call: {
    icon: "notifications_active",
    label: "تجهيز واستدعاء",
    className:
      "px-3 py-1.5 bg-surface-container-high text-primary hover:bg-primary hover:text-on-primary",
  },
  reminder: {
    icon: "sms",
    label: "تذكير واتساب",
    className:
      "px-3 py-1.5 bg-surface-container-low hover:bg-surface-container-high text-emerald-700",
  },
  edit: {
    icon: "edit_note",
    title: "تعديل الحجز والمدفوعات",
    className: "p-1.5 text-on-surface-variant hover:bg-surface-container-high",
  },
  more: {
    icon: "more_vert",
    title: "خيارات إضافية",
    className: "p-1.5 text-on-surface-variant hover:bg-surface-container-high",
  },
  cancel: {
    icon: "event_busy",
    title: "إلغاء أو ترحيل",
    className: "p-1.5 text-error hover:bg-error-container/40",
  },
};
