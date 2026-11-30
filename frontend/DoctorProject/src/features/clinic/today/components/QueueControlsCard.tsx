import QueueFilters from "./QueueFilters";
import QueueHeader from "./QueueHeader";

/** كارت التحكم الرئيسي: العنوان والأزرار + البحث والفلاتر */
export default function QueueControlsCard() {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-4 sm:p-space-lg shadow-sm flex flex-col gap-space-md">
      <QueueHeader />
      <QueueFilters />
    </div>
  );
}
