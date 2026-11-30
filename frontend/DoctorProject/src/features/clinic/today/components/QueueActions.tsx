import Icon from "@/components/ui/Icon";
import { actionStyle, type ActionKind } from "../queueModel";

interface QueueActionsProps {
  actions: ActionKind[];
}

const base =
  "inline-flex items-center gap-1 rounded-lg text-label-sm transition-all";

/** أزرار إجراءات الصف: بتتحدد حسب نوع كل زرار */
export default function QueueActions({ actions }: QueueActionsProps) {
  // TODO(logic): onClick لكل زرار
  // TODO(routing): زرار "الروشتة" بيودّي لصفحة كتابة الروشتة
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {actions.map((kind) => {
        const a = actionStyle[kind];
        const content = (
          <>
            <Icon
              name={a.icon}
              className={`${a.label ? "text-sm" : "text-base"} ${
                a.iconClass ?? ""
              }`}
            />
            {a.label && <span>{a.label}</span>}
          </>
        );

        if (a.isLink) {
          return (
            <a key={kind} href="#" className={`${base} ${a.className}`}>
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
            className={`${base} ${a.className}`}
          >
            {content}
          </button>
        );
      })}
    </div>
  );
}
