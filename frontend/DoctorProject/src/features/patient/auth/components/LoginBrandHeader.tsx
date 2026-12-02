import Icon from '@/components/ui/Icon';

const brand = {
  name: 'عيادة د. مي عبد العزيز',
  specialty: 'استشاري الأمراض الباطنة والسكر والغدد الصماء',
};

/** شعار العيادة واسمها وتخصصها */
export default function LoginBrandHeader() {
  // TODO(routing): الشعار بيودّي لصفحة المريض الرئيسية
  return (
    <a href="#" className="flex flex-col items-center text-center gap-space-sm hover:opacity-95 transition-opacity">
      <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center shadow-sm">
        <div className="w-12 h-12 rounded-full bg-primary-container/10 flex items-center justify-center text-primary">
          <Icon name="stethoscope" filled className="text-[32px]" />
        </div>
      </div>
      <div className="flex flex-col items-center gap-1">
        <h2 className="text-headline-md text-on-surface tracking-tight">{brand.name}</h2>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-2xl bg-surface-container text-primary text-label-md">
          <Icon name="verified" className="text-[18px] shrink-0" />
          <span>{brand.specialty}</span>
        </div>
      </div>
    </a>
  );
}