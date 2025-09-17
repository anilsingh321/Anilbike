
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Bike, Bell, User, Search, MapPin, SlidersHorizontal, IndianRupee, Star, Calendar, Home as HomeIcon, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { WheelyLogo } from '@/components/ui/wheely-logo';

const allVehicles = [
  { id: 1, name: "Mountain Bike", tag: "BIKE", type: "Bikes", imageUrl: "https://picsum.photos/seed/bike1/400/300", imageHint: "mountain bike" },
  { id: 2, name: "Electric Scooter", tag: "EV", type: "Scooters", imageUrl: "https://picsum.photos/seed/scooter1/400/300", imageHint: "electric scooter" },
  { id: 3, name: "City Cruiser", tag: "BIKE", type: "Bikes", imageUrl: "https://picsum.photos/seed/bike2/400/300", imageHint: "city bike" },
  { id: 4, name: "Compact Scooter", tag: "SCOOTER", type: "Scooters", imageUrl: "https://picsum.photos/seed/scooter2/400/300", imageHint: "scooter" },
  { id: 5, name: "Hybrid Bike", tag: "BIKE", type: "Bikes", imageUrl: "https://picsum.photos/seed/bike3/400/300", imageHint: "hybrid bike" },
  { id: 6, name: "Foldable Scooter", tag: "EV", type: "Scooters", imageUrl: "https://picsum.photos/seed/scooter3/400/300", imageHint: "foldable scooter" },
];

const categories = [
  { name: "All", icon: <Bike className="size-6" /> },
  { name: "Bikes", icon: <Bike className="size-6" /> },
  { name: "Scooters", icon: <Bike className="size-6" /> },
];

const stats = [
  { value: "8", label: "Available Now" },
  { value: "3", label: "Top Rated" },
  { value: "75", label: "Starting From", isPrice: true },
];

const navItems = [
    { icon: <HomeIcon />, label: 'Home', href: '/home', active: true },
    { icon: <Calendar />, label: 'Booking', href: '/booking' },
    { icon: <User />, label: 'Profile', href: '/profile' },
    { icon: <MoreHorizontal />, label: 'More', href: '/more' },
];


export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredVehicles = allVehicles.filter(vehicle => {
    const categoryMatch = activeCategory === 'All' || vehicle.type === activeCategory;
    const searchMatch = vehicle.name.toLowerCase().includes(searchTerm.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const featuredVehicles = filteredVehicles.slice(0, 2);

  return (
    <div className="bg-background text-foreground min-h-screen font-body flex flex-col max-w-sm mx-auto">
      <header className="bg-primary text-primary-foreground p-6 pb-20 rounded-b-3xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold font-headline">Hello, John!</h1>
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
          <div className="grid grid-cols-3 gap-4">
            {categories.map((cat) => (
              <Card 
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`flex flex-col items-center justify-center p-4 aspect-square rounded-xl shadow-sm cursor-pointer transition-colors ${activeCategory === cat.name ? 'bg-primary text-primary-foreground' : 'bg-card'}`}
              >
                <div className={`p-3 rounded-lg mb-2 ${activeCategory === cat.name ? 'bg-white/20' : 'bg-secondary'}`}>
                  {React.cloneElement(cat.icon, { className: `size-6 ${activeCategory === cat.name ? 'text-white' : ''}` })}
                </div>
                <p className="font-semibold text-sm">{cat.name}</p>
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
                <div className="grid grid-cols-2 gap-4">
                    {featuredVehicles.map(vehicle => (
                        <Card key={vehicle.id} className="overflow-hidden rounded-xl shadow-sm">
                            <div className="relative">
                                 <Image 
                                    src={vehicle.imageUrl} 
                                    alt={vehicle.name} 
                                    width={400} 
                                    height={300} 
                                    data-ai-hint={vehicle.imageHint}
                                    className="w-full h-24 object-cover" 
                                />
                                <Badge className="absolute top-2 left-2">{vehicle.tag}</Badge>
                                <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-8 w-8 bg-black/30 text-white hover:bg-black/50">
                                    <Bike />
                                </Button>
                            </div>
                            <CardContent className="p-3">
                                <p className="font-semibold">{vehicle.name}</p>
                            </CardContent>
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
}

// Dummy Avatar components for compilation
const Avatar = ({ children, ...props }: { children: React.ReactNode, [key: string]: any }) => <div {...props}>{children}</div>
const AvatarImage = (props: { [key: string]: any }) => <img {...props} className="rounded-full w-10 h-10" />
const AvatarFallback = ({ children, ...props }: { children: React.ReactNode, [key: string]: any }) => <div {...props}>{children}</div>
