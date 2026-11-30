import QueueCards from "./QueueCards";
import QueueEmptyState from "./QueueEmptyState";
import QueuePagination from "./QueuePagination";
import QueueTable from "./QueueTable";

// TODO(logic): true لما البحث أو الفلتر ما يرجّعش نتائج
const isEmpty = false;

/** كارت القايمة: جدول (xl+) أو كروت + الحالة الفاضية + الترقيم */
export default function QueueListCard() {
  return (
    <div className="rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden">
      {isEmpty ? (
        <QueueEmptyState />
      ) : (
        <>
          <QueueTable />
          <QueueCards />
        </>
      )}
      <QueuePagination />
    </div>
  );
}
