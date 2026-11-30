import Icon from "@/components/ui/Icon";
import {
  paymentStyle,
  statusStyle,
  turnStyle,
  type QueueRow,
} from "../queueModel";

/** شارة رقم الدور */
export function TurnBadge({ turn }: { turn: QueueRow["turn"] }) {
  return (
    <span
      className={`inline-flex w-fit items-center px-2 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${
        turnStyle[turn.tone].badge
      }`}
    >
      {turn.label}
    </span>
  );
}

/** شارة حالة السداد */
export function PaymentBadge({ payment }: { payment: QueueRow["payment"] }) {
  const s = paymentStyle[payment.tone];
  return (
    <span
      className={`inline-flex w-fit items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${s.badge}`}
    >
      {s.icon && <Icon name={s.icon} className="text-xs" />}
      {payment.label}
    </span>
  );
}

/** كبسولة حالة الحضور */
export function StatusPill({ status }: { status: QueueRow["status"] }) {
  const s = statusStyle[status.kind];
  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 px-3 py-1 rounded-full text-label-sm font-semibold whitespace-nowrap ${s.pill}`}
    >
      {s.dot && <span className={`w-2 h-2 rounded-full ${s.dot}`} />}
      {s.icon && <Icon name={s.icon} className="text-sm text-tertiary" />}
      {status.label}
    </span>
  );
}
