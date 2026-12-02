import Icon from '@/components/ui/Icon';
import {
  AmbientBackground,
  LoginBrandHeader,
  LoginCard,
  OtpChannelSelector,
  OtpCodeInput,
  PhoneField,
  PrivacyNote,
  WelcomeNote,
} from '@/features/patient/auth';

/** SCREEN_12 — تسجيل دخول المريض برمز التحقق (UI فقط) */
export default function PatientLoginPage() {
  // TODO(logic): onSubmit + preventDefault، التحقق من الرمز ثم التنقل لصفحة الطابور (TODO(routing))
  return (
    <main className="relative isolate min-h-screen bg-surface flex flex-col items-center justify-center gap-space-md px-4 py-6 sm:py-space-lg">
      <AmbientBackground />

      <LoginCard>
        <LoginBrandHeader />
        <WelcomeNote />

        <form className="flex flex-col gap-space-lg">
          <PhoneField />
          <OtpChannelSelector />
          <OtpCodeInput />

          <button
            type="button"
            className="w-full h-14 bg-primary-container hover:bg-primary text-on-primary rounded-xl text-label-lg shadow-lg shadow-primary-container/20 flex items-center justify-center gap-2 active:scale-[0.99] transition-all"
          >
            <span>تأكيد ودخول العيادة</span>
            <Icon name="login" className="text-[22px]" />
          </button>
        </form>

        <PrivacyNote />
      </LoginCard>

      <p className="text-center text-outline text-label-sm flex flex-wrap items-center justify-center gap-x-2">
        <span>نظام العيادة المعتمد</span>
        <span>•</span>
        <span>د. مي عبد العزيز</span>
        <span>•</span>
        <span>محافظة القاهرة</span>
      </p>
    </main>
  );
}