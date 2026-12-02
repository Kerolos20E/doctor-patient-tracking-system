/** رسالة الترحيب */
export default function WelcomeNote() {
    return (
      <div className="bg-surface-container-low rounded-xl p-space-md text-center flex flex-col gap-1.5">
        <h1 className="text-headline-sm text-primary-container">أهلاً بك في عيادتك الرقمية</h1>
        <p className="text-body-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
          سجّل دخولك لمتابعة دورك المباشر في الكشف، حجز موعدك، واستعراض روشتاتك والتحاليل بكل يسر وسهولة.
        </p>
      </div>
    );
  }