
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronLeft, ChevronRight, Home, Calendar, User, HelpCircle, Wallet } from 'lucide-react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { subscribeToUserBookings, Booking } from '@/services/booking-service';

const navItems = [
    { icon: <Home />, label: 'Home', href: '/home' },
    { icon: <Calendar />, label: 'Bookings', href: '/booking', active: true },
    { icon: <User />, label: 'Profile', href: '/profile' },
    { icon: <HelpCircle />, label: 'Support', href: '/support' },
    { icon: <Wallet />, label: 'Wallet', href: '#' },
];

const statusStyles: { [key: string]: { dot: string, text: string } } = {
  Approved: { dot: 'bg-green-500', text: 'text-green-500' },
  'On Review': { dot: 'bg-blue-500', text: 'text-blue-500' },
  Completed: { dot: 'bg-gray-500', text: 'text-gray-500' },
  Cancelled: { dot: 'bg-red-500', text: 'text-red-500' },
};


export default function BookingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
      } else {
        router.push('/');
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, [router]);
  
  useEffect(() => {
    if (user) {
        const unsubscribeBookings = subscribeToUserBookings(user.uid, setBookings);
        return () => unsubscribeBookings();
    }
  }, [user]);

  const filterBookings = (statuses: string[]) => bookings.filter(b => statuses.includes(b.status));

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }
  
  return (
    <div className="bg-background text-foreground min-h-screen font-body flex flex-col max-w-sm mx-auto">
      <header className="p-4 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ChevronLeft />
        </Button>
        <h1 className="text-xl font-bold font-headline">My Bookings</h1>
      </header>

      <main className="flex-1 px-4 space-y-6 pb-24">
         <Tabs defaultValue="on-review" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-card">
                <TabsTrigger value="on-review">On Review</TabsTrigger>
                <TabsTrigger value="approved">Approved</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>
            <TabsContent value="on-review" className="mt-4 space-y-4">
                <BookingList bookings={filterBookings(['On Review'])} />
            </TabsContent>
            <TabsContent value="approved" className="mt-4 space-y-4">
                 <BookingList bookings={filterBookings(['Approved'])} />
            </TabsContent>
            <TabsContent value="history" className="mt-4 space-y-4">
                <BookingList bookings={filterBookings(['Completed', 'Cancelled'])} />
            </TabsContent>
        </Tabs>
      </main>
      
      <footer className="fixed bottom-0 left-0 right-0 bg-card border-t max-w-sm mx-auto">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col h-auto p-1 items-center justify-center gap-1 text-muted-foreground data-[active=true]:text-primary"
              data-active={item.active}
            >
              {React.cloneElement(item.icon, {
                className: item.active ? 'text-primary' : '',
              })}
              <span className="text-xs">{item.label}</span>
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
}


const BookingList = ({ bookings }: { bookings: Booking[] }) => {
    if (bookings.length === 0) {
        return <p className="text-muted-foreground text-center py-10">No bookings found in this category.</p>
    }

    return (
        <div className="space-y-4">
            {bookings.map(booking => (
                <Card key={booking.id} className="bg-card p-4 flex items-center justify-between transition-transform hover:scale-[1.02]">
                    <div className="flex items-center gap-4 w-full">
                         <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                             <Image 
                                src={booking.vehicleImage}
                                alt={booking.vehicleName}
                                fill
                                className="object-cover"
                                data-ai-hint={booking.vehicleImageHint}
                             />
                        </div>
                        <div className="flex-grow min-w-0">
                            <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${statusStyles[booking.status]?.dot}`}></span>
                                <p className={`font-semibold text-sm ${statusStyles[booking.status]?.text}`}>{booking.status}</p>
                            </div>
                            <p className="font-bold truncate">{booking.vehicleName}</p>
                            <p className="text-sm text-muted-foreground truncate">Booking ID: {booking.id}</p>
                        </div>
                    </div>
                    <ChevronRight className="text-muted-foreground flex-shrink-0"/>
                </Card>
            ))}
        </div>
    )
}

    