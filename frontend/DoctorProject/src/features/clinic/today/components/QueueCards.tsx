import Icon from "@/components/ui/Icon";
import { rowStyle, rows, turnStyle } from "../queueModel";
import { PaymentBadge, StatusPill, TurnBadge } from "./QueueBadges";
import QueueActions from "./QueueActions";

/** كروت الطابور (تحت 1280px). بتعرض كل المرضى مش اثنين بس زي الأصل */
export default function QueueCards() {
  return (
    <div className="xl:hidden flex flex-col divide-y divide-surface-container">
      {rows.map((r) => (
        <div
          key={r.id}
          className={`p-space-md flex flex-col gap-3 ${
            rowStyle[r.status.kind]
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`text-label-md font-bold ${
                  turnStyle[r.turn.tone].id
                }`}
              >
                {r.id}
              </span>
              <TurnBadge turn={r.turn} />
            </div>
            <StatusPill status={r.status} />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-label-md font-bold text-on-surface">
              {r.name}
            </span>
            <span className="text-body-sm text-on-surface-variant">
              {r.age} • {r.gender} • {r.visit.type} ({r.visit.price})
            </span>
            <span className="text-label-sm text-on-surface-variant">
              {r.note}
            </span>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              {r.allergy && (
                <span className="px-2 py-0.5 rounded bg-error-container/60 text-on-error-container text-[11px] flex items-center gap-1">
                  <Icon name="warning" className="text-xs" />
                  {r.allergy}
                </span>
              )}
              <PaymentBadge payment={r.payment} />
              {r.payment.detail && (
                <span className="text-[11px] text-on-surface-variant">
                  {r.payment.detail}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-surface-container">
            <div className="flex items-center gap-2">
              <a
                href={`https://wa.me/2${r.phone}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="محادثة واتساب"
                className="p-2 rounded-lg bg-surface-container-low text-emerald-700"
              >
                <Icon name="chat" className="text-base" />
              </a>
              <span className="font-mono text-sm text-on-surface" dir="ltr">
                {r.phone}
              </span>
            </div>
            <QueueActions actions={r.actions} />
          </div>
        </div>
      ))}
    </div>
  );
}
