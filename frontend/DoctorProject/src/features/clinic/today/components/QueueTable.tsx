import Icon from "@/components/ui/Icon";
import { rowStyle, rows, turnStyle } from "../queueModel";
import { PaymentBadge, StatusPill, TurnBadge } from "./QueueBadges";
import QueueActions from "./QueueActions";

const columns = [
  "رقم الحجز والدور",
  "المريض والبيانات الطبية",
  "التواصل",
  "نوع الزيارة والتكلفة",
  "حالة وطريقة السداد",
  "حالة الحضور",
];

/** جدول الطابور (من 1280px). تحتها بنستخدم QueueCards */
export default function QueueTable() {
  return (
    <div className="hidden xl:block overflow-x-auto">
      <table className="w-full min-w-[980px] text-start border-collapse">
        <thead>
          <tr className="bg-surface-container-low text-on-surface-variant text-label-sm">
            {columns.map((c) => (
              <th key={c} className="py-3.5 px-4 font-semibold text-start">
                {c}
              </th>
            ))}
            <th className="py-3.5 px-4 font-semibold text-center">
              إجراءات سريعة
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-surface-container">
          {rows.map((r) => (
            <tr
              key={r.id}
              className={`hover:bg-surface-container-low/60 transition-colors ${
                rowStyle[r.status.kind]
              }`}
            >
              <td className="py-4 px-4 align-middle">
                <div className="flex flex-col gap-0.5">
                  <span
                    className={`text-label-md font-bold ${
                      turnStyle[r.turn.tone].id
                    }`}
                  >
                    {r.id}
                  </span>
                  <TurnBadge turn={r.turn} />
                </div>
              </td>

              <td className="py-4 px-4 align-middle">
                <div className="flex flex-col">
                  <div className="flex flex-wrap items-center gap-x-2">
                    <span className="text-label-md font-bold text-on-surface">
                      {r.name}
                    </span>
                    <span className="text-label-sm text-on-surface-variant">
                      ({r.age} - {r.gender})
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 mt-1 text-label-sm text-on-surface-variant">
                    {r.allergy && (
                      <span className="px-2 py-0.5 rounded bg-error-container/60 text-on-error-container text-[11px] font-medium flex items-center gap-1">
                        <Icon name="warning" className="text-xs" />
                        {r.allergy}
                      </span>
                    )}
                    <span>
                      {r.allergy && "• "}
                      {r.note}
                    </span>
                  </div>
                </div>
              </td>

              <td className="py-4 px-4 align-middle">
                <div className="flex items-center gap-2">
                  <span
                    className="text-body-sm text-on-surface font-mono"
                    dir="ltr"
                  >
                    {r.phone}
                  </span>
                  <a
                    href={`https://wa.me/2${r.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="محادثة واتساب"
                    aria-label="محادثة واتساب"
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      r.status.kind === "in-clinic"
                        ? "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700"
                        : "bg-surface-container-low hover:bg-emerald-500/20 text-on-surface-variant hover:text-emerald-700"
                    }`}
                  >
                    <Icon name="chat" className="text-base" />
                  </a>
                </div>
              </td>

              <td className="py-4 px-4 align-middle">
                <div className="flex flex-col">
                  <span className="text-label-md text-on-surface">
                    {r.visit.type}
                  </span>
                  <span
                    className={`text-label-sm font-bold ${
                      r.visit.free ? "text-tertiary" : "text-primary"
                    }`}
                  >
                    {r.visit.price}
                  </span>
                </div>
              </td>

              <td className="py-4 px-4 align-middle">
                <div className="flex flex-col gap-1">
                  <PaymentBadge payment={r.payment} />
                  {r.payment.detail && (
                    <span className="text-[11px] text-on-surface-variant">
                      {r.payment.detail}
                    </span>
                  )}
                </div>
              </td>

              <td className="py-4 px-4 align-middle">
                <StatusPill status={r.status} />
              </td>

              <td className="py-4 px-4 align-middle">
                <div className="flex justify-center">
                  <QueueActions actions={r.actions} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
