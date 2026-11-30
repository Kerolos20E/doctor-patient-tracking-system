import Icon from "@/components/ui/Icon";

/** حالة "مفيش نتائج" بعد البحث أو الفلترة */
export default function QueueEmptyState() {
  // TODO(logic): إعادة ضبط البحث والفلاتر
  return (
    <div className="p-space-xl flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant mb-space-sm">
        <Icon name="person_search" className="text-3xl" />
      </div>
      <h3 className="text-headline-sm text-on-surface">
        لم يتم العثور على أي حجز مطابق
      </h3>
      <p className="text-body-sm text-on-surface-variant mt-1 max-w-sm">
        تأكد من كتابة الاسم أو رقم الحجز بشكل صحيح، أو قم بإعادة ضبط معايير
        التصفية.
      </p>
      <button
        type="button"
        className="mt-space-md px-space-md py-2 rounded-xl bg-surface-container-low hover:bg-surface-container-high text-primary text-label-sm font-semibold transition-all"
      >
        إعادة ضبط البحث
      </button>
    </div>
  );
}
