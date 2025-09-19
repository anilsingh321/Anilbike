
'use client'
import React, { useState, useEffect } from 'react';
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
import { Vehicle, subscribeToVehicles, addVehicle } from '@/services/vehicle-service';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';

const vehicleSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  type: z.enum(['bike', 'scooter', 'ev'], { required_error: 'Type is required' }),
  price: z.preprocess(
    (a) => parseFloat(z.string().parse(a)),
    z.number().positive('Price must be positive')
  ),
  range: z.string().min(1, 'Mileage is required'),
  features: z.string().min(1, 'Features are required'),
  imageUrl: z.string().url('Must be a valid image URL').optional().or(z.literal('')),
});

type VehicleFormValues = z.infer<typeof vehicleSchema>;

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<VehicleFormValues>({
    resolver: zodResolver(vehicleSchema),
  });

  useEffect(() => {
    const unsubscribe = subscribeToVehicles(setVehicles);
    return () => unsubscribe();
  }, []);

  const filteredVehicles = vehicles.filter(v =>
    v.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const onSubmit: SubmitHandler<VehicleFormValues> = async (data) => {
    try {
      const newVehicle: Omit<Vehicle, 'id'> = {
        ...data,
        tag: 'New', // Default tag
        rating: 0, // Default rating
        reviews: 0, // Default reviews
        imageHint: data.name, // Default hint
        features: data.features.split(',').map(f => f.trim()),
        imageUrl: data.imageUrl || `https://picsum.photos/seed/${data.name.replace(/\s/g, '')}/800/600`,
      };
      await addVehicle(newVehicle);
      toast({ title: 'Vehicle Added', description: `${data.name} has been successfully added.` });
      setIsDialogOpen(false);
      reset();
    } catch (error) {
      console.error("Failed to add vehicle:", error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to add vehicle.' });
    }
  };

  return (
    <div className="flex-1 p-8 pt-6 space-y-6 bg-gray-50/50">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Vehicles</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" /> Add Vehicle
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Vehicle</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">Name</Label>
                  <div className="col-span-3">
                    <Input id="name" {...register('name')} className="w-full" />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="type" className="text-right">Type</Label>
                   <div className="col-span-3">
                    <select {...register('type')} className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                        <option value="">Select type</option>
                        <option value="bike">Bike</option>
                        <option value="scooter">Scooter</option>
                        <option value="ev">EV</option>
                    </select>
                    {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type.message}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="price" className="text-right">Price/day</Label>
                   <div className="col-span-3">
                    <Input id="price" type="number" {...register('price')} className="w-full" />
                    {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
                   </div>
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="range" className="text-right">Mileage</Label>
                   <div className="col-span-3">
                    <Input id="range" {...register('range')} placeholder="e.g., 45 km/L" className="w-full" />
                    {errors.range && <p className="text-red-500 text-xs mt-1">{errors.range.message}</p>}
                   </div>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="features" className="text-right">Features</Label>
                   <div className="col-span-3">
                    <Input id="features" {...register('features')} placeholder="Comma-separated" className="w-full" />
                    {errors.features && <p className="text-red-500 text-xs mt-1">{errors.features.message}</p>}
                   </div>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="imageUrl" className="text-right">Image URL</Label>
                   <div className="col-span-3">
                    <Input id="imageUrl" {...register('imageUrl')} placeholder="https://picsum.photos/..." className="w-full" />
                    {errors.imageUrl && <p className="text-red-500 text-xs mt-1">{errors.imageUrl.message}</p>}
                   </div>
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                     <div className="col-start-2 col-span-3">
                        <p className="text-xs text-muted-foreground">Image upload is a placeholder. Please provide a URL.</p>
                     </div>
                 </div>
              </div>
              <DialogFooter>
                <Button type="submit">Save changes</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input 
          placeholder="Search by vehicle name" 
          className="pl-10 w-full bg-card"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="border rounded-lg bg-card">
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
            {filteredVehicles.map((vehicle) => (
              <TableRow key={vehicle.id}>
                <TableCell className="font-medium">{vehicle.name}</TableCell>
                <TableCell>₹{vehicle.price}/day</TableCell>
                <TableCell>
                  <Badge
                    variant={vehicle.availability === 'Available' ? 'default' : 'destructive'}
                    className={
                      vehicle.availability === 'Available'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }
                  >
                    {vehicle.availability || 'Available'}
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
