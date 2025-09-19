'use client';
import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  Home,
  Bike,
  Book,
  Users,
  Banknote,
  FileText,
  LogOut,
  User,
} from 'lucide-react';
import { RideEaseLogo } from '@/components/ui/rideease-logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { Button } from '@/components/ui/button';

const menuItems = [
  {
    href: '/admin/dashboard',
    label: 'Overview',
    icon: Home,
  },
  {
    href: '/admin/vehicles',
    label: 'Vehicles',
    icon: Bike,
  },
  {
    href: '/admin/bookings',
    label: 'Bookings',
    icon: Book,
  },
  {
    href: '/admin/users',
    label: 'Users',
    icon: Users,
  },
  {
    href: '/admin/finance',
    label: 'Finance',
    icon: Banknote,
  },
  {
    href: '/admin/reports',
    label: 'Reports',
    icon: FileText,
  },
];

const ADMIN_EMAIL = 'singsatya909@gmail.com';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = React.useState(true);
  const [user, setUser] = React.useState<any>(null);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        if(currentUser.email === ADMIN_EMAIL) {
          setUser(currentUser);
          setLoading(false);
        } else {
          router.push('/home'); // Redirect non-admins
        }
      } else {
        router.push('/'); // Redirect unauthenticated users
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleSignOut = async () => {
    await auth.signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading admin dashboard...
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <RideEaseLogo className="h-8 w-8" />
            <span className="text-lg font-semibold">RideEase Admin</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
                    tooltip={{
                      children: item.label,
                    }}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center justify-between border-t border-sidebar-border p-2">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user?.photoURL || ''} alt="Admin" />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
              <div className="flex flex-col text-xs">
                <span className="font-semibold">{user?.displayName || 'Admin User'}</span>
                <span className="text-muted-foreground">{user?.email}</span>
              </div>
            </div>

            <Button variant="ghost" size="icon" onClick={handleSignOut} title="Sign Out">
              <LogOut size={16} />
            </Button>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
