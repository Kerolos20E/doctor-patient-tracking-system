import Icon from '@/components/ui/Icon';

// بيانات ثابتة للعرض
const digits = ['8', '4', '1', '9', '2', '0'];
const timer = '00:45';

const boxClass =
  'w-full min-w-0 h-14 sm:h-16 text-center text-headline-lg text-on-surface bg-surface-container-low rounded-xl focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-hidden transition-all shadow-sm';

/** رمز التحقق: 6 خانات + العدّاد + تبديل قناة الإرسال */
export default function OtpCodeInput() {
  // TODO(logic): الانتقال التلقائي بين الخانات، اللصق، الحذف للخلف، العدّاد الحقيقي، تبديل قناة الإرسال
  return (
    <div role="group" aria-labelledby="otp-label" className="flex flex-col gap-3 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span id="otp-label" className="text-label-lg text-on-surface flex items-center gap-1.5">
          <Icon name="pin" className="text-primary text-xl" />
          <span>رمز التحقق السريع (OTP)</span>
        </span>
        <span className="text-label-sm text-tertiary font-medium flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse" />
          تم الإرسال لرقمك
        </span>
      </div>

      <div dir="ltr" className="grid grid-cols-6 gap-2 sm:gap-3">
        {digits.map((d, i) => (
          <input
            key={i}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            defaultValue={d}
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            aria-label={`الرقم ${i + 1} من 6`}
            className={boxClass}
          />
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1 text-body-sm">
        <div className="flex items-center gap-1.5 text-on-surface-variant font-medium">
          <Icon name="schedule" className="text-[18px] text-outline" />
          <span>إعادة إرسال الرمز خلال:</span>
          <span dir="ltr" className="text-label-md text-tertiary font-bold tracking-wider">
            {timer}
          </span>
        </div>
        <button
          type="button"
          className="group text-primary hover:text-primary-container text-label-md flex items-center gap-1 transition-colors"
        >
          <Icon name="swap_horiz" className="text-[18px] transition-transform group-hover:-translate-x-0.5" />
          <span>أرسل الرمز عبر تطبيق واتساب بدلاً من SMS</span>
        </button>
      </div>
    </div>
  );
}