import ClinicDashboardLayout from "@/layouts/ClinicDashboardLayout";
import {
  DoctorStatusBar,
  KpiTiles,
  LiveAlertBanner,
  LiveQueueSection,
  NextPatientCard,
  QueueCommandCenter,
} from "@/features/clinic/home";

/** SCREEN_20 — الرئيسية وحالة العيادة (UI فقط) */
export default function DashboardHomePage() {
  return (
    <ClinicDashboardLayout activeNav="home">
      <div className="flex flex-col gap-space-lg py-space-lg">
        <DoctorStatusBar />
        <LiveAlertBanner />
        <KpiTiles />

        <section className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg items-start">
          <div className="xl:col-span-7 2xl:col-span-8 min-w-0">
            <QueueCommandCenter />
          </div>
          <div className="xl:col-span-5 2xl:col-span-4 min-w-0">
            <NextPatientCard />
          </div>
        </section>

        <LiveQueueSection />
      </div>
    </ClinicDashboardLayout>
  );
}
