import ClinicDashboardLayout from "@/layouts/ClinicDashboardLayout";
import Toast from "@/components/ui/Toast";
import {
  EmergencyBookingModal,
  QueueControlsCard,
  QueueListCard,
  ReorderDrawer,
  TodayStats,
} from "@/features/clinic/today";

// TODO(logic): خليهم useState
const isReorderOpen = false;
const isEmergencyOpen = false;
const isToastVisible = false;

/** SCREEN_16 — كشوفات وحجوزات اليوم (UI فقط) */
export default function TodayPatientsPage() {
  return (
    <ClinicDashboardLayout activeNav="today">
      <div className="flex flex-col gap-space-lg py-space-lg pb-12">
        <TodayStats />
        <QueueControlsCard />
        <QueueListCard />
      </div>

      <ReorderDrawer open={isReorderOpen} />
      <EmergencyBookingModal open={isEmergencyOpen} />
      <Toast visible={isToastVisible} message="تم تحديث حالة المريض بنجاح" />
    </ClinicDashboardLayout>
  );
}
