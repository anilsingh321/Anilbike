
'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bike, Bell, User, Search, MapPin, SlidersHorizontal, IndianRupee, Star, Calendar, Home as HomeIcon, HelpCircle, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { Vehicle, subscribeToVehicles } from '@/services/vehicle-service';

const categories = [
  { name: "All", icon: <Bike className="size-6" /> },
  { name: "Bikes", icon: <Bike className="size-6" /> },
  { name: "Scooters", icon: <Bike className="size-6" /> },
  { name: "EVs", icon: <Bike className="size-6" /> },
];

const stats = [
  { value: "8", label: "Available Now", isPrice: false },
  { value: "3", label: "Top Rated", isPrice: false },
  { value: "75", label: "Starting From", isPrice: true },
];

const navItems = [
    { icon: <HomeIcon />, label: 'Home', href: '/home', active: true },
    { icon: <Calendar />, label: 'Bookings', href: '/booking' },
    { icon: <User />, label: 'Profile', href: '/profile' },
    { icon: <HelpCircle />, label: 'Support', href: '/support' },
    { icon: <Wallet />, label: 'Wallet', href: '#' },
];


export default function HomePage() {
  const [allVehicles, setAllVehicles] = useState<Vehicle[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.push('/');
      }
      setLoading(false);
    });

    const unsubscribeVehicles = subscribeToVehicles(setAllVehicles);

    return () => {
      unsubscribeAuth();
      unsubscribeVehicles();
    };
  }, [router]);

  const filteredVehicles = allVehicles.filter(vehicle => {
    const categoryMatch = activeCategory === 'All' || vehicle.type.toLowerCase() === activeCategory.toLowerCase().slice(0, -1);
    const searchMatch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const getTopRatedCount = () => {
    return allVehicles.filter(v => v.rating >= 4.5).length;
  }

  const getStartingPrice = () => {
    if (allVehicles.length === 0) return 0;
    return Math.min(...allVehicles.map(v => v.price));
  }


  if (loading) {
    return (
        <div className="flex items-center justify-center min-h-screen">
          <p>Loading...</p>
        </div>
    );
  }

  return (
    <div className="bg-background text-foreground min-h-screen font-body flex flex-col max-w-sm mx-auto">
      <header className="bg-card text-primary-foreground p-6 pb-20 rounded-b-3xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold font-headline">Hello, {user?.displayName || user?.email?.split('@')[0] || 'User'}!</h1>
            <p className="text-sm opacity-90">Find your perfect ride</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
            </Button>
            <Link href="/profile">
              <Avatar>
                <AvatarImage src={user?.photoURL || `https://i.pravatar.cc/150?u=${user?.uid}`} data-ai-hint="person face" />
                <AvatarFallback>{(user?.displayName?.[0] || user?.email?.[0] || 'U').toUpperCase()}</AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </div>
      </header>
      
      <main className="flex-1 -mt-14 px-4 space-y-6 pb-24">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search bikes, scooters, EVs..." 
            className="pl-10 h-12 rounded-xl shadow-md bg-card"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 text-primary bg-primary/10 hover:bg-primary/20 h-9 w-9">
            <SlidersHorizontal />
          </Button>
        </div>

        <div className="flex justify-between items-center p-2 rounded-lg bg-card shadow-sm">
            <div className="flex items-center gap-2">
                <MapPin className="text-muted-foreground"/>
                <span className="font-semibold">Koramangala, Bangalore</span>
            </div>
            <Button variant="ghost" size="sm" className="text-primary bg-primary/10 hover:bg-primary/20">{filteredVehicles.length} available</Button>
        </div>

        <div>
          <h2 className="text-xl font-bold font-headline mb-3">Categories</h2>
          <div className="grid grid-cols-4 gap-3">
            {categories.map((cat) => (
              <Card 
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex flex-col items-center justify-center p-3 aspect-square rounded-xl shadow-sm cursor-pointer transition-colors ${activeCategory === cat.name ? 'bg-primary text-primary-foreground' : 'bg-card'}`}
              >
                <div className={`p-2 rounded-lg mb-1 ${activeCategory === cat.name ? 'bg-white/20' : 'bg-secondary'}`}>
                  {React.cloneElement(cat.icon, { className: `size-5 ${activeCategory === cat.name ? 'text-white' : 'text-primary'}` })}
                </div>
                <p className="font-semibold text-xs text-center">{cat.name}</p>
              </Card>
            ))}
          </div>
        </div>

         <div className="grid grid-cols-3 gap-4">
            <Card className="p-4 flex flex-col items-center justify-center rounded-xl shadow-sm bg-card">
              <div className="flex items-center">
                <p className="text-2xl font-bold">{filteredVehicles.length}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1 text-center">Available Now</p>
            </Card>
             <Card className="p-4 flex flex-col items-center justify-center rounded-xl shadow-sm bg-card">
              <div className="flex items-center">
                <p className="text-2xl font-bold">{getTopRatedCount()}</p>
                <Star className="h-4 w-4 ml-1 text-yellow-400 fill-yellow-400" />
              </div>
              <p className="text-xs text-muted-foreground mt-1 text-center">Top Rated</p>
            </Card>
             <Card className="p-4 flex flex-col items-center justify-center rounded-xl shadow-sm bg-card">
              <div className="flex items-center">
                 <IndianRupee className="h-5 w-5" />
                <p className="text-2xl font-bold">{getStartingPrice()}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1 text-center">Starting From</p>
            </Card>
        </div>

        <div>
            <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-bold font-headline">Featured Vehicles</h2>
                <Button variant="link" className="text-primary">See All</Button>
            </div>
             {filteredVehicles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredVehicles.map(vehicle => (
                        <Card key={vehicle.id} className="overflow-hidden rounded-xl shadow-sm w-full bg-card">
                           <div className="flex items-center">
                                <div className="relative w-1/3">
                                     <Image 
                                        src={vehicle.imageUrl} 
                                        alt={vehicle.name} 
                                        width={150} 
                                        height={150} 
                                        data-ai-hint={vehicle.imageHint}
                                        className="w-full h-32 object-cover" 
                                    />
                                    <Badge variant="secondary" className="absolute top-2 left-2">{vehicle.tag}</Badge>
                                </div>
                                <CardContent className="p-4 w-2/3">
                                    <p className="font-bold text-lg">{vehicle.name}</p>
                                    <div className="flex items-center text-sm text-muted-foreground my-1">
                                        <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400"/> {vehicle.rating}
                                        <span className="mx-2">|</span>
                                        <span>{vehicle.type.charAt(0).toUpperCase() + vehicle.type.slice(1)}</span>
                                    </div>
                                    <div className="flex justify-between items-center mt-2">
                                        <div>
                                            <p className="text-lg font-bold"><IndianRupee className="inline h-4 w-4 -mt-1"/>{vehicle.price}</p>
                                            <p className="text-xs text-muted-foreground">/ day</p>
                                        </div>
                                        <Button asChild size="sm">
                                            <Link href={`/vehicles/${vehicle.id}`}>Book Now</Link>
                                        </Button>
                                    </div>
                                </CardContent>
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <p className="text-center text-muted-foreground py-8">No vehicles found.</p>
            )}
        </div>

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
                {React.cloneElement(item.icon, {className: item.active ? "text-primary": ""})}
                <span className="text-xs">{item.label}</span>
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
}
