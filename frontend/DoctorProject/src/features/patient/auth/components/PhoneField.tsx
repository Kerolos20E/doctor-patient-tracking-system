import Icon from '@/components/ui/Icon';

/** خانة رقم الهاتف المحمول */
export default function PhoneField() {
  // TODO(logic): value/onChange + التحقق من الرقم (إظهار علامة الصح لما يكون صحيح) + تنظيف الصفر الأول
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <label htmlFor="patient-phone" className="text-label-lg text-on-surface flex items-center gap-1.5">
          <Icon name="smartphone" className="text-primary text-xl" />
          <span>رقم الهاتف المحمول</span>
        </label>
        <span className="text-label-sm text-outline">مخصص للشبكات المصرية</span>
      </div>

      {/* الصف كله LTR: علم + كود الدولة على الشمال ثم الرقم */}
      <div
        dir="ltr"
        className="flex items-center w-full bg-surface-container-lowest rounded-xl shadow-sm transition-shadow focus-within:shadow-md focus-within:ring-2 focus-within:ring-primary/30"
      >
        <div className="flex items-center gap-2 px-3.5 self-stretch bg-surface-container rounded-s-xl select-none">
          <span className="flex flex-col w-6 h-4 overflow-hidden rounded-xs ring-1 ring-outline-variant" aria-hidden="true">
            <span className="flex-1 bg-red-600" />
            <span className="flex-1 bg-white" />
            <span className="flex-1 bg-black" />
          </span>
          <span className="text-label-md text-on-surface-variant tracking-wider">+20</span>
        </div>
        <input
          id="patient-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          defaultValue="0109 876 5432"
          placeholder="0101 234 5678"
          className="w-full min-w-0 h-[52px] px-3 sm:px-4 text-body-md sm:text-headline-sm text-on-surface bg-transparent focus:outline-hidden placeholder:text-outline-variant font-medium tracking-wide sm:tracking-widest"
        />
        <div className="ps-1 pe-3 text-tertiary flex items-center">
          <Icon name="check_circle" filled className="text-[22px]" />
        </div>
      </div>
    </div>
  );
}