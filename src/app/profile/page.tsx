
'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import {
  ChevronLeft,
  ShieldCheck,
  ChevronRight,
  User,
  Calendar,
  Home as HomeIcon,
  HelpCircle,
  Wallet,
  Settings,
  LogOut,
  IndianRupee,
} from 'lucide-react';
import { onAuthStateChanged, User as FirebaseUser, updateProfile } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const navItems = [
  { icon: <HomeIcon />, label: 'Home', href: '/home' },
  { icon: <Calendar />, label: 'Bookings', href: '/booking' },
  { icon: <User />, label: 'Profile', href: '/profile', active: true },
  { icon: <HelpCircle />, label: 'Support', href: '/support' },
  { icon: <Wallet />, label: 'Wallet', href: '#' },
];

export default function ProfilePage() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setDisplayName(currentUser.displayName || currentUser.email?.split('@')[0] || '');
        setPhoneNumber(currentUser.phoneNumber || '');
      } else {
        router.push('/');
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [router]);

  const handleSave = async () => {
    if (user) {
      try {
        await updateProfile(user, {
          displayName: displayName,
        });
        // You'll need a more complex flow for phone number updates, usually involving verification.
        // For this demo, we'll just update the state.
        toast({ title: 'Profile updated successfully!' });
        setIsEditing(false);
      } catch (error: any) {
        toast({
          variant: 'destructive',
          title: 'Update failed',
          description: error.message,
        });
      }
    }
  };

  const handleEditToggle = () => {
    if (isEditing) {
      // If cancelling, revert changes
      if (user) {
        setDisplayName(user.displayName || user.email?.split('@')[0] || '');
        setPhoneNumber(user.phoneNumber || '');
      }
    }
    setIsEditing(!isEditing);
  };
  
  const handleSignOut = async () => {
    try {
      await auth.signOut();
      router.push('/');
      toast({ title: 'Logged out successfully.' });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Logout failed',
        description: error.message,
      });
    }
  };

  const userEmail = user?.email || 'user@example.com';
  const userNameForAvatar = (displayName || user?.email?.split('@')[0] || 'U')?.[0]?.toUpperCase() || 'U';


  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground min-h-screen font-body flex flex-col max-w-sm mx-auto">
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
              src={user?.photoURL || `https://i.pravatar.cc/150?u=${user?.uid}`}
              data-ai-hint="person face"
              alt={displayName}
            />
            <AvatarFallback>{userNameForAvatar}</AvatarFallback>
          </Avatar>
          <h2 className="text-2xl font-bold">{displayName}</h2>
          <p className="text-muted-foreground">{userEmail}</p>
        </div>
        
        <div className="flex justify-end gap-2">
            {isEditing && (
                 <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
            )}
             <Button onClick={isEditing ? handleSave : handleEditToggle}>
                {isEditing ? 'Save' : 'Edit Profile'}
             </Button>
        </div>


        <Card className="bg-card">
          <CardContent className="p-4">
            <h3 className="text-lg font-semibold mb-4">Personal Details</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Name</p>
                {isEditing ? (
                  <Input 
                    value={displayName} 
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="bg-card"
                  />
                ) : (
                  <p>{displayName}</p>
                )}
              </div>
              <Separator />
               <div>
                <p className="text-sm text-muted-foreground mb-1">Contact Number</p>
                 {isEditing ? (
                  <Input 
                    value={phoneNumber} 
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="bg-card"
                  />
                ) : (
                  <p>{phoneNumber || 'Not provided'}</p>
                )}
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p>{userEmail}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardContent className="p-4">
            <h3 className="text-lg font-semibold mb-4">KYC Verification</h3>
            <div className="space-y-2">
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
        
        <Card className="bg-card">
            <CardContent className="p-4">
                <h3 className="text-lg font-semibold mb-4">Wallet</h3>
                 <div className="flex items-center justify-between p-4 rounded-lg bg-secondary">
                    <div>
                        <p className="text-sm text-muted-foreground">Balance</p>
                        <p className="text-2xl font-bold flex items-center"><IndianRupee size={20}/> 500.00</p>
                    </div>
                    <Button>Add Money</Button>
                </div>
            </CardContent>
        </Card>
        
        <Card className="bg-card">
            <CardContent className="p-4">
                <h3 className="text-lg font-semibold mb-4">Account</h3>
                <div className="space-y-2">
                    <button className="w-full flex justify-between items-center py-2 text-left">
                        <div className='flex items-center gap-2'>
                            <Settings className="h-5 w-5 text-muted-foreground"/>
                            <p>Settings</p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </button>
                    <Separator/>
                    <button className="w-full flex items-center gap-2 py-2 text-left text-red-500" onClick={handleSignOut}>
                        <LogOut className="h-5 w-5"/>
                        <p>Log Out</p>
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
