
'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';
import { ArrowUp } from 'lucide-react';
import Link from 'next/link';

const chartData = [
  { month: 'January', revenue: 186 },
  { month: 'February', revenue: 305 },
  { month: 'March', revenue: 237 },
  { month: 'April', revenue: 73 },
  { month: 'May', revenue: 209 },
  { month: 'June', revenue: 214 },
];

const chartConfig = {
  revenue: {
    label: 'Revenue',
    color: 'hsl(var(--chart-1))',
  },
};

const refunds = [
  {
    bookingId: 'BK12345',
    user: 'Liam Carter',
    vehicle: 'Sedan',
    amount: '$250',
    status: 'Pending',
  },
  {
    bookingId: 'BK67890',
    user: 'Olivia Bennett',
    vehicle: 'SUV',
    amount: '$300',
    status: 'Processed',
  },
  {
    bookingId: 'BK24680',
    user: 'Noah Harper',
    vehicle: 'Truck',
    amount: '$400',
    status: 'Pending',
  },
];

const offers = [
  {
    name: 'Summer Sale',
    discount: '10%',
    startDate: '2024-06-01',
    endDate: '2024-08-31',
    status: 'Active',
  },
  {
    name: 'Winter Special',
    discount: '15%',
    startDate: '2024-12-01',
    endDate: '2025-02-28',
    status: 'Inactive',
  },
];

const refundStatusStyles: { [key: string]: string } = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Processed: 'bg-green-100 text-green-800',
};

const offerStatusStyles: { [key: string]: string } = {
  Active: 'bg-green-100 text-green-800',
  Inactive: 'bg-gray-100 text-gray-800',
};


export default function FinancesPage() {
  return (
    <div className="flex-1 p-8 pt-6 space-y-6 bg-background">
      <h1 className="text-3xl font-bold">Finances</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue</CardTitle>
            <CardDescription>Last 30 Days</CardDescription>
            <div className="flex items-center gap-2 text-3xl font-bold">
              $12,500
              <span className="flex items-center text-sm font-medium text-green-500">
                <ArrowUp className="h-4 w-4" />
                +15%
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <AreaChart
                accessibilityLayer
                data={chartData}
                margin={{ left: 12, right: 12 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Area
                  dataKey="revenue"
                  type="natural"
                  fill="var(--color-revenue)"
                  fillOpacity={0.4}
                  stroke="var(--color-revenue)"
                  stackId="a"
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              Process New Refund
            </Button>
            <Button className="w-full justify-start" variant="outline">
              Create New Offer
            </Button>
            <Button className="w-full justify-start" variant="outline">
              Generate Report
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Refunds</CardTitle>
          <Button variant="outline">View All</Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {refunds.map((refund) => (
                <TableRow key={refund.bookingId}>
                  <TableCell className="font-medium">{refund.bookingId}</TableCell>
                  <TableCell>{refund.user}</TableCell>
                  <TableCell>{refund.vehicle}</TableCell>
                  <TableCell>{refund.amount}</TableCell>
                  <TableCell>
                    <Badge
                      className={refundStatusStyles[refund.status]}
                    >
                      {refund.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Link href="#" className="text-primary hover:underline">
                      {refund.status === 'Pending' ? 'Process Refund' : 'View Details'}
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Offers</CardTitle>
          <Button>Create Offer</Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Offer Name</TableHead>
                <TableHead>Discount</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {offers.map((offer) => (
                <TableRow key={offer.name}>
                  <TableCell className="font-medium">{offer.name}</TableCell>
                  <TableCell>{offer.discount}</TableCell>
                  <TableCell>{offer.startDate}</TableCell>
                  <TableCell>{offer.endDate}</TableCell>
                  <TableCell>
                     <Badge className={offerStatusStyles[offer.status]}>
                      {offer.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Link href="#" className="text-primary hover:underline">
                      Edit
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
