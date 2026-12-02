import Icon from '@/components/ui/Icon';

/** صندوق السرية والأمان */
export default function PrivacyNote() {
  return (
    <div className="p-3.5 rounded-xl bg-surface-container-low flex items-start gap-3">
      <Icon name="shield_with_heart" filled className="text-primary text-[24px] shrink-0 mt-0.5" />
      <div className="flex flex-col">
        <span className="text-label-md text-on-surface">سرية وأمان سجلاتك</span>
        <p className="text-body-sm text-on-surface-variant leading-snug">
          بياناتك الطبية، نتائج التحاليل، ومواعيد كشفك مشفرة ومحمية بالكامل وفق أحدث معايير الخصوصية الطبية.
        </p>
      </div>
    </div>
  );
}