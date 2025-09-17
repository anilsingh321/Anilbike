import { DashboardLayout } from '@/components/dashboard-layout';
import { KycDashboard } from '@/components/kyc-dashboard';

export default function Home() {
  return (
    <DashboardLayout>
      <KycDashboard />
    </DashboardLayout>
  );
}
