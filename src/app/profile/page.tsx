
'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
  ChevronLeft,
  Pencil,
  ShieldCheck,
  ChevronRight,
  User,
  Calendar,
  Home as HomeIcon,
  HelpCircle,
} from 'lucide-react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const navItems = [
  { icon: <HomeIcon />, label: 'Home', href: '/home' },
  { icon: <Calendar />, label: 'Booking', href: '/booking' },
  { icon: <User />, label: 'Profile', href: '/profile', active: true },
  { icon: <HelpCircle />, label: 'Support', href: '/support' },
];

export default function ProfilePage() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const userName = user?.displayName || user?.email?.split('@')[0] || 'Ethan Carter';
  const userPhone = user?.phoneNumber || '+1-555-123-4567';
  const userEmail = user?.email || 'ethan.carter@email.com';

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground min-h-screen font-body flex flex-col max-w-sm mx-auto dark">
      <header className="p-4 flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ChevronLeft />
        </Button>
        <h1 className="text-xl font-bold font-headline">Profile</h1>
      </header>

      <main className="flex-1 px-4 space-y-6 pb-24">
        <div className="flex flex-col items-center text-center space-y-2">
          <Avatar className="h-24 w-24 border-4 border-primary/50">
            <AvatarImage
              src="https://picsum.photos/seed/ethan/100/100"
              data-ai-hint="person face"
              alt="Ethan Carter"
            />
            <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
          </Avatar>
          <h2 className="text-2xl font-bold">{userName}</h2>
          <p className="text-muted-foreground">{userPhone}</p>
        </div>

        <Card className="bg-card">
          <CardContent className="p-0">
            <h3 className="p-4 text-lg font-semibold">Personal Details</h3>
            <div className="space-y-2 px-4 pb-4">
              <div className="flex justify-between items-center py-2">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p>{userName}</p>
                </div>
                <Button variant="ghost" size="icon">
                  <Pencil className="h-4 w-4" />
                </Button>
              </div>
              <Separator />
              <div className="flex justify-between items-center py-2">
                <div>
                  <p className="text-sm text-muted-foreground">Contact Number</p>
                  <p>{userPhone}</p>
                </div>
                <Button variant="ghost" size="icon">
                  <Pencil className="h-4 w-4" />
                </Button>
              </div>
              <Separator />
              <div className="flex justify-between items-center py-2">
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p>{userEmail}</p>
                </div>
                <Button variant="ghost" size="icon">
                  <Pencil className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="p-0">
            <h3 className="p-4 text-lg font-semibold">KYC Verification</h3>
            <div className="space-y-2 px-4 pb-4">
              <div className="flex justify-between items-center py-2">
                <p>KYC Status</p>
                <div className="flex items-center gap-2 text-green-400">
                  <span>Verified</span>
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </div>
              <Separator />
              <button className="w-full flex justify-between items-center py-2 text-left">
                <p>View KYC Documents</p>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </button>
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-card border-t max-w-sm mx-auto">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <Link key={item.label} href={item.href} legacyBehavior>
              <a
                className="flex flex-col h-auto p-1 items-center justify-center gap-1 text-muted-foreground data-[active=true]:text-primary"
                data-active={item.active}
              >
                {React.cloneElement(item.icon, {
                  className: item.active ? 'text-primary' : '',
                })}
                <span className="text-xs">{item.label}</span>
              </a>
            </Link>
          ))}
        </div>
      </footer>
    </div>
  );
}
