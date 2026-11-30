import Icon from "@/components/ui/Icon";

type Trailing =
  | { type: "badge"; text: string; className: string }
  | { type: "promote" };

interface ReorderItem {
  name: string;
  note: string;
  /** لون الشريط الجانبي */
  accent: string;
  trailing: Trailing;
}

// بيانات ثابتة للعرض
const items: ReorderItem[] = [
  {
    name: "كريم دسوقي (#A-2042)",
    note: "الدور الحالي: 8 (استشارة تحاليل)",
    accent: "border-primary",
    trailing: {
      type: "badge",
      text: "التالي",
      className: "bg-emerald-500/10 text-emerald-700 font-bold",
    },
  },
  {
    name: "سارة حسام الدين (#A-2043)",
    note: "الدور الحالي: 9 (كشف باطنة)",
    accent: "border-amber-500",
    trailing: { type: "promote" },
  },
  {
    name: "داليا المنشاوي (#A-2045)",
    note: "الدور الحالي: 10 (متأخرة 15د)",
    accent: "border-surface-variant",
    trailing: {
      type: "badge",
      text: "تأخير",
      className: "bg-amber-500/10 text-amber-800",
    },
  },
];

interface ReorderDrawerProps {
  open: boolean;
}

/** درج إعادة ترتيب أولوية الانتظار */
export default function ReorderDrawer({ open }: ReorderDrawerProps) {
  if (!open) return null;

  // TODO(logic): السحب والإفلات، تقديم أولوية، الحفظ، الإلغاء، الإغلاق (Esc/الخلفية)
  return (
    <div className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-xs flex justify-end">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reorder-title"
        className="w-full max-w-md h-full bg-surface-container-lowest shadow-2xl flex flex-col p-4 sm:p-space-lg overflow-y-auto"
      >
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-surface-container">
          <div>
            <h2 id="reorder-title" className="text-headline-sm text-on-surface">
              إعادة ترتيب أولوية الانتظار
            </h2>
            <p className="text-label-sm text-on-surface-variant">
              اسحب أو عدّل أولوية دخول المرضى يدويًا
            </p>
          </div>
          <button
            type="button"
            aria-label="إغلاق"
            className="p-2 rounded-xl text-on-surface-variant hover:bg-surface-container-high transition-colors shrink-0"
          >
            <Icon name="close" className="text-xl" />
          </button>
        </div>

        <div className="my-space-md flex flex-col gap-2 flex-1">
          {items.map((item) => (
            <div
              key={item.name}
              className={`p-3 rounded-xl bg-surface-container-low flex items-center justify-between gap-2 border-s-4 ${item.accent}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon
                  name="drag_indicator"
                  className="text-on-surface-variant cursor-grab shrink-0"
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-label-md font-bold text-on-surface">
                    {item.name}
                  </span>
                  <span className="text-label-sm text-on-surface-variant">
                    {item.note}
                  </span>
                </div>
              </div>

              {item.trailing.type === "badge" ? (
                <span
                  className={`shrink-0 whitespace-nowrap px-2 py-0.5 rounded text-xs ${item.trailing.className}`}
                >
                  {item.trailing.text}
                </span>
              ) : (
                <button
                  type="button"
                  title="تقديم أولوية طارئة"
                  aria-label="تقديم أولوية طارئة"
                  className="p-1 rounded text-primary hover:bg-surface-container-high shrink-0"
                >
                  <Icon name="arrow_upward" className="text-lg" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-surface-container flex gap-2">
          <button
            type="button"
            className="flex-1 py-3 rounded-xl bg-primary text-on-primary text-label-md font-bold hover:bg-primary-container transition-all"
          >
            حفظ الترتيب الجديد
          </button>
          <button
            type="button"
            className="px-4 py-3 rounded-xl bg-surface-container-low text-on-surface-variant text-label-md hover:bg-surface-container-high transition-all"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}
