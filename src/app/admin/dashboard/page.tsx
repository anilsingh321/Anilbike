
'use client';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Bike, BookOpen, CircleUserRound, Banknote } from 'lucide-react';

const kpis = [
  {
    title: 'Total Vehicles',
    value: '24',
    icon: <Bike className="h-6 w-6 text-primary" />,
    description: 'Total number of active vehicles',
  },
  {
    title: 'Active Bookings',
    value: '12',
    icon: <BookOpen className="h-6 w-6 text-primary" />,
    description: 'Current ongoing vehicle bookings',
  },
  {
    title: 'Pending KYC',
    value: '5',
    icon: <CircleUserRound className="h-6 w-6 text-primary" />,
    description: 'Users awaiting KYC approval',
  },
  {
    title: 'Total Revenue',
    value: '₹1,25,000',
    icon: <Banknote className="h-6 w-6 text-primary" />,
    description: 'Revenue generated this month',
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {kpi.title}
              </CardTitle>
              {kpi.icon}
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className="text-xs text-muted-foreground">
                {kpi.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
       <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Recent Bookings</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
                <p className="text-sm text-muted-foreground">No recent bookings to display.</p>
            </CardContent>
          </Card>
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Vehicle Availability</CardTitle>
            </CardHeader>
            <CardContent>
                 <p className="text-sm text-muted-foreground">Vehicle availability data will be shown here.</p>
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
