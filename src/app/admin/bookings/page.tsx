
import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const bookings = [
  {
    bookingId: 'BK12345',
    vehicle: 'Tesla Model S',
    user: 'Ethan Carter',
    startDate: '2024-07-15',
    endDate: '2024-07-20',
    status: 'Approved',
  },
  {
    bookingId: 'BK67890',
    vehicle: 'BMW X5',
    user: 'Olivia Bennett',
    startDate: '2024-07-10',
    endDate: '2024-07-12',
    status: 'Pending',
  },
  {
    bookingId: 'BK24680',
    vehicle: 'Audi Q7',
    user: 'Noah Thompson',
    startDate: '2024-07-05',
    endDate: '2024-07-08',
    status: 'Completed',
  },
  {
    bookingId: 'BK13579',
    vehicle: 'Mercedes-Benz E-Class',
    user: 'Sophia Clark',
    startDate: '2024-07-01',
    endDate: '2024-07-03',
    status: 'Cancelled',
  },
  {
    bookingId: 'BK98765',
    vehicle: 'Volvo XC90',
    user: 'Liam Walker',
    startDate: '2024-06-25',
    endDate: '2024-06-28',
    status: 'Approved',
  },
  {
    bookingId: 'BK54321',
    vehicle: 'Lexus RX',
    user: 'Isabella Scott',
    startDate: '2024-06-20',
    endDate: '2024-06-22',
    status: 'Pending',
  },
  {
    bookingId: 'BK11223',
    vehicle: 'Porsche Cayenne',
    user: 'Mason Hill',
    startDate: '2024-06-15',
    endDate: '2024-06-18',
    status: 'Completed',
  },
  {
    bookingId: 'BK33445',
    vehicle: 'Land Rover Range Rover',
    user: 'Ava Green',
    startDate: '2024-06-10',
    endDate: '2024-06-12',
    status: 'Cancelled',
  },
  {
    bookingId: 'BK55667',
    vehicle: 'Jaguar F-Type',
    user: 'James Baker',
    startDate: '2024-06-05',
    endDate: '2024-06-08',
    status: 'Approved',
  },
  {
    bookingId: 'BK77889',
    vehicle: 'Maserati Ghibli',
    user: 'Mia Evans',
    startDate: '2024-06-01',
    endDate: '2024-06-03',
    status: 'Pending',
  },
];

const statusStyles: { [key: string]: string } = {
  Approved: 'bg-green-100 text-green-800 hover:bg-green-100/80',
  Pending: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100/80',
  Completed: 'bg-blue-100 text-blue-800 hover:bg-blue-100/80',
  Cancelled: 'bg-red-100 text-red-800 hover:bg-red-100/80',
};

export default function BookingsPage() {
  return (
    <div className="flex-1 p-8 pt-6 space-y-6 bg-background">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Bookings</h1>
        <p className="text-muted-foreground">Manage and oversee all vehicle bookings.</p>
      </div>

      <div className="border rounded-lg bg-card text-card-foreground shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Booking ID</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Start Date</TableHead>
              <TableHead>End Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking.bookingId}>
                <TableCell className="font-medium">{booking.bookingId}</TableCell>
                <TableCell>{booking.vehicle}</TableCell>
                <TableCell>{booking.user}</TableCell>
                <TableCell>{booking.startDate}</TableCell>
                <TableCell>{booking.endDate}</TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={cn("border-transparent", statusStyles[booking.status])}
                  >
                    {booking.status}
                  </Badge>
                </TableCell>
                <TableCell>
                    <Link href="#" className="text-primary hover:underline">View Details</Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
