
'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bike, Bell, User, Search, MapPin, SlidersHorizontal, IndianRupee, Star, Calendar, Home as HomeIcon, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';

type Vehicle = {
  id: string;
  name: string;
  tag: string;
  type: string;
  imageUrl: string;
  imageHint: string;
  price: number;
  rating: number;
};

const demoVehicles: Vehicle[] = [
    { id: '1', name: 'Royal Enfield Classic', tag: 'Popular', type: 'bike', imageUrl: 'https://picsum.photos/seed/bike1/400/300', imageHint: 'motorcycle classic', price: 120, rating: 4.5 },
    { id: '2', name: 'Honda Activa', tag: 'Best Value', type: 'scooter', imageUrl: 'https://picsum.photos/seed/scooter1/400/300', imageHint: 'scooter city', price: 80, rating: 4.2 },
    { id: '3', name: 'Ather 450X', tag: 'Eco-friendly', type: 'ev', imageUrl: 'https://picsum.photos/seed/ev1/400/300', imageHint: 'electric scooter', price: 150, rating: 4.8 },
    { id: '4', name: 'Bajaj Pulsar', tag: 'Sport', type: 'bike', imageUrl: 'https://picsum.photos/seed/bike2/400/300', imageHint: 'sport motorcycle', price: 110, rating: 4.3 },
    { id: '5', name: 'TVS Jupiter', tag: 'Family', type: 'scooter', imageUrl: 'https://picsum.photos/seed/scooter2/400/300', imageHint: 'scooter family', price: 85, rating: 4.1 },
    { id: '6', name: 'Ola S1 Pro', tag: 'Featured', type: 'ev', imageUrl: 'https://picsum.photos/seed/ev2/400/300', imageHint: 'electric scooter modern', price: 160, rating: 4.7 },
];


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
    { icon: <Calendar />, label: 'Booking', href: '/booking' },
    { icon: <User />, label: 'Profile', href: '/profile' },
    { icon: <MoreHorizontal />, label: 'More', href: '/more' },
];


export default function HomePage() {
  const [allVehicles, setAllVehicles] = useState<Vehicle[]>(demoVehicles);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
      } else {
        router.push('/');
      }
    });

    return () => unsubscribe();
  }, [router]);

  const filteredVehicles = allVehicles.filter(vehicle => {
    const categoryMatch = activeCategory === 'All' || vehicle.type.toLowerCase() === activeCategory.toLowerCase().slice(0, -1);
    const searchMatch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });

  if (loading) {
    return (
        <div className="flex items-center justify-center min-h-screen">
          <p>Loading...</p>
        </div>
    );
  }

  return (
    <div className="bg-background text-foreground min-h-screen font-body flex flex-col max-w-sm mx-auto">
      <header className="bg-primary text-primary-foreground p-6 pb-20 rounded-b-3xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold font-headline">Hello, {user?.email?.split('@')[0] || 'User'}!</h1>
            <p className="text-sm opacity-90">Find your perfect ride</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell />
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500"></span>
            </Button>
            <Link href="/profile">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/user/40/40" data-ai-hint="person face" />
                <AvatarFallback>JD</AvatarFallback>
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
            className="pl-10 h-12 rounded-xl shadow-md"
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
                  {React.cloneElement(cat.icon, { className: `size-5 ${activeCategory === cat.name ? 'text-white' : ''}` })}
                </div>
                <p className="font-semibold text-xs text-center">{cat.name}</p>
              </Card>
            ))}
          </div>
        </div>

         <div className="grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="p-4 flex flex-col items-center justify-center rounded-xl shadow-sm">
                <div className="flex items-center">
                  {stat.isPrice && <IndianRupee className="h-5 w-5" />}
                  <p className="text-2xl font-bold">{stat.label === 'Available Now' ? filteredVehicles.length : stat.value}</p>
                  {!stat.isPrice && stat.label === "Top Rated" && <Star className="h-4 w-4 ml-1 text-yellow-400 fill-yellow-400" />}
                </div>
                <p className="text-xs text-muted-foreground mt-1 text-center">{stat.label}</p>
              </Card>
            ))}
        </div>

        <div>
            <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-bold font-headline">Featured Vehicles</h2>
                <Button variant="link" className="text-primary">See All</Button>
            </div>
             {filteredVehicles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredVehicles.map(vehicle => (
                        <Card key={vehicle.id} className="overflow-hidden rounded-xl shadow-sm w-full">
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
                                        <Button size="sm">Book Now</Button>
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
            <Link key={item.label} href={item.href} legacyBehavior>
                <a className="flex flex-col h-auto p-1 items-center justify-center gap-1 text-muted-foreground data-[active=true]:text-primary" data-active={item.active}>
                    {React.cloneElement(item.icon, {className: item.active ? "text-primary": ""})}
                    <span className="text-xs">{item.label}</span>
                </a>
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
