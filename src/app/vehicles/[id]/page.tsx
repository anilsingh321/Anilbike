
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Star, CheckCircle, IndianRupee, Home, Calendar, User, HelpCircle, Wallet } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { getVehicleById, Vehicle } from '@/services/vehicle-service';
import { useToast } from '@/hooks/use-toast';

const navItems = [
    { icon: <Home />, label: 'Home', href: '/home' },
    { icon: <Calendar />, label: 'Booking', href: '/booking' },
    { icon: <User />, label: 'Profile', href: '/profile' },
    { icon: <HelpCircle />, label: 'Support', href: '/support' },
    { icon: <Wallet />, label: 'Wallet', href: '#' },
];

export default function VehicleDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const { toast } = useToast();

  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<FirebaseUser | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push('/');
      } else {
        setUser(currentUser);
        const vehicleId = Array.isArray(id) ? id[0] : id;
        getVehicleById(vehicleId)
            .then(v => {
                if (v) {
                    setVehicle(v);
                } else {
                    toast({ variant: 'destructive', title: 'Error', description: 'Vehicle not found.' });
                    router.push('/home');
                }
            })
            .finally(() => setLoading(false));
      }
    });

    return () => unsubscribe();
  }, [id, router, toast]);

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  if (!vehicle) {
    return <div className="flex items-center justify-center min-h-screen">Vehicle not found.</div>;
  }

  return (
    <div className="bg-background text-foreground min-h-screen font-body flex flex-col max-w-sm mx-auto">
      <header className="p-4 flex items-center gap-4 sticky top-0 bg-background z-10">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ChevronLeft />
        </Button>
        <h1 className="text-xl font-bold font-headline">Vehicle Details</h1>
      </header>

      <main className="flex-1 pb-24">
        <div className="relative h-64">
          <Image
            src={vehicle.imageUrl}
            alt={vehicle.name}
            fill
            className="object-cover"
            data-ai-hint={vehicle.imageHint}
          />
        </div>

        <div className="p-4 space-y-3 bg-card rounded-t-2xl -mt-6 relative">
            <h2 className="text-2xl font-bold font-headline">{vehicle.name}</h2>
            <p className="text-muted-foreground text-sm">{vehicle.type.charAt(0).toUpperCase() + vehicle.type.slice(1)} | {vehicle.range}</p>
            <div className="flex items-center gap-2">
                <div className="flex items-center text-yellow-400">
                    {[...Array(Math.floor(vehicle.rating))].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                    {vehicle.rating % 1 !== 0 && <Star key="half" className="w-5 h-5" />}
                    {[...Array(5 - Math.ceil(vehicle.rating))].map((_, i) => <Star key={`empty-${i}`} className="w-5 h-5" />)}
                </div>
                <span className="font-semibold text-sm">{vehicle.rating}</span>
                <span className="text-muted-foreground text-sm">({vehicle.reviews} reviews)</span>
            </div>
        </div>
        
        <Tabs defaultValue="details" className="w-full px-4 py-4">
            <TabsList>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            <TabsContent value="details" className="mt-4 space-y-6">
                 <div>
                    <h3 className="text-lg font-semibold font-headline mb-3">Specifications</h3>
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Model</span>
                            <span className="font-medium">{vehicle.name}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">Type</span>
                            <span className="font-medium">{vehicle.type.charAt(0).toUpperCase() + vehicle.type.slice(1)}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">Mileage</span>
                            <span className="font-medium">{vehicle.range}</span>
                        </div>
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-semibold font-headline mb-3">Features</h3>
                    <ul className="space-y-3">
                        {vehicle.features.map(feature => (
                            <li key={feature} className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-primary" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </TabsContent>
            <TabsContent value="reviews" className="mt-4">
                <p className="text-muted-foreground text-center">No reviews yet.</p>
            </TabsContent>
        </Tabs>
        
        <div className="p-4 fixed bottom-16 left-0 right-0 max-w-sm mx-auto bg-card border-t border-border">
            <Button size="lg" className="w-full" asChild>
                <Link href={`/booking/${vehicle.id}`}>Book Now (<IndianRupee className="inline h-4 w-4" />{vehicle.price}/day)</Link>
            </Button>
        </div>

      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-card border-t max-w-sm mx-auto">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col h-auto p-1 items-center justify-center gap-1 text-muted-foreground data-[active=true]:text-primary"
            >
              {React.cloneElement(item.icon, {
                className: '',
              })}
              <span className="text-xs">{item.label}</span>
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
}
