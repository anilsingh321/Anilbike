import { Bike, Bell, User, Search, MapPin, SlidersHorizontal, IndianRupee, Star, Calendar, Home as HomeIcon, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const categories = [
  { name: "All", icon: <Bike className="size-6 text-white" /> },
  { name: "Bikes", icon: <Bike className="size-6" /> },
  { name: "Scooters", icon: <Bike className="size-6" /> },
];

const stats = [
  { value: "8", label: "Available Now" },
  { value: "3", label: "Top Rated" },
  { value: "75", label: "Starting From", isPrice: true },
];

const featuredVehicles = [
  {
    id: 1,
    name: "Bike Mechanic",
    tag: "BIKE",
    imageUrl: "https://picsum.photos/seed/bike1/400/300",
    imageHint: "bike mechanic"
  },
  {
    id: 2,
    name: "EV Scooter",
    tag: "EV",
    imageUrl: "https://picsum.photos/seed/bike2/400/300",
    imageHint: "electric scooter"
  },
];

const navItems = [
    { icon: <HomeIcon className="text-primary" />, label: 'Home' },
    { icon: <Calendar />, label: 'Booking' },
    { icon: <User />, label: 'Profile' },
    { icon: <MoreHorizontal />, label: 'More' },
]


export default function Home() {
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
            <Button variant="ghost" size="icon">
              <User />
            </Button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 -mt-14 px-4 space-y-6 pb-24">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search bikes, scooters, EVs..." className="pl-10 h-12 rounded-xl shadow-md" />
          <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 text-primary bg-primary/10 hover:bg-primary/20 h-9 w-9">
            <SlidersHorizontal />
          </Button>
        </div>

        <div className="flex justify-between items-center p-2 rounded-lg bg-card shadow-sm">
            <div className="flex items-center gap-2">
                <MapPin className="text-muted-foreground"/>
                <span className="font-semibold">Koramangala, Bangalore</span>
            </div>
            <Button variant="ghost" size="sm" className="text-primary bg-primary/10 hover:bg-primary/20">8 available</Button>
        </div>

        <div>
          <h2 className="text-xl font-bold font-headline mb-3">Categories</h2>
          <div className="grid grid-cols-3 gap-4">
            {categories.map((cat, index) => (
              <Card 
                key={cat.name} 
                className={`flex flex-col items-center justify-center p-4 aspect-square rounded-xl shadow-sm ${index === 0 ? 'bg-primary text-primary-foreground' : 'bg-card'}`}
              >
                <div className={`p-3 rounded-lg mb-2 ${index === 0 ? 'bg-white/20' : 'bg-secondary'}`}>
                  {cat.icon}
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
                  <p className="text-2xl font-bold">{stat.value}</p>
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
        </div>

      </main>
       <footer className="fixed bottom-0 left-0 right-0 bg-card border-t max-w-sm mx-auto">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <Button key={item.label} variant="ghost" className="flex flex-col h-auto p-1 items-center justify-center gap-1 text-muted-foreground data-[active=true]:text-primary">
              {item.icon}
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </div>
      </footer>
    </div>
  );
}
