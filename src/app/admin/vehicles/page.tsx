
'use client'
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Plus } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const vehicles = [
  {
    name: 'Tesla Model S',
    price: '$150/day',
    availability: 'Available',
  },
  {
    name: 'BMW X5',
    price: '$120/day',
    availability: 'Unavailable',
  },
    {
    name: 'Mercedes-Benz C-Class',
    price: '$100/day',
    availability: 'Available',
  },
    {
    name: 'Audi Q7',
    price: '$130/day',
    availability: 'Available',
  },
    {
    name: 'Lexus RX',
    price: '$110/day',
    availability: 'Unavailable',
  },
];

export default function VehiclesPage() {
  return (
    <div className="flex-1 p-8 pt-6 space-y-6 bg-gray-50/50">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Vehicles</h1>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Vehicle
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search by vehicle name" className="pl-10 w-full" />
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>VEHICLE</TableHead>
              <TableHead>PRICE</TableHead>
              <TableHead>AVAILABILITY</TableHead>
              <TableHead>ACTIONS</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vehicles.map((vehicle) => (
              <TableRow key={vehicle.name}>
                <TableCell className="font-medium">{vehicle.name}</TableCell>
                <TableCell>{vehicle.price}</TableCell>
                <TableCell>
                  <Badge
                    variant={vehicle.availability === 'Available' ? 'default' : 'destructive'}
                    className={
                      vehicle.availability === 'Available'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }
                  >
                    {vehicle.availability}
                  </Badge>
                </TableCell>
                <TableCell>
                    <Link href="#" className="text-primary hover:underline">Edit</Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
