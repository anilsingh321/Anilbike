'use client';

import React, { useState, useEffect } from 'react';
import {
  Bell,
  Search,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { cn } from '@/lib/utils';
import { placeholderImages } from '@/lib/placeholder-images.json';
import { User, subscribeToUsers, updateUser } from '@/services/user-service';

const kycStatusStyles: { [key: string]: string } = {
  Verified: 'bg-green-100 text-green-800',
  Pending: 'bg-yellow-100 text-yellow-800',
  Rejected: 'bg-red-100 text-red-800',
};

const userStatusStyles: { [key: string]: string } = {
  Active: 'text-green-600',
  Blocked: 'text-red-600',
};

const adminAvatar = placeholderImages.find(p => p.id === 'admin-avatar');

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [activeTab, setActiveTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeToUsers(setUsers);
    return () => unsubscribe();
  }, []);

  const handleStatusUpdate = async (userId: string, newStatus: 'Verified' | 'Rejected' | 'Blocked' | 'Active') => {
    let updateData: Partial<User> = {};
    if (newStatus === 'Verified' || newStatus === 'Rejected') {
        updateData.kycStatus = newStatus;
    }
    if (newStatus === 'Blocked' || newStatus === 'Active') {
        updateData.status = newStatus;
    }

    try {
        await updateUser(userId, updateData);
    } catch (error) {
        console.error("Failed to update user status:", error);
    }
  };

  const filteredUsers = users.filter((user) => {
    const statusFilter = activeTab === 'All' || user.status === activeTab;
    const searchFilter = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase());
    return statusFilter && searchFilter;
  });

  return (
    <div className="flex-1 p-8 pt-6 space-y-6 bg-background">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Users</h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search users..." 
              className="pl-10 w-64 bg-card"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>
          <Avatar className="h-9 w-9">
             <AvatarImage src={adminAvatar?.imageUrl} alt="Admin" data-ai-hint={adminAvatar?.imageHint} />
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {['All', 'Active', 'Blocked'].map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? 'default' : 'outline'}
              onClick={() => setActiveTab(tab)}
              className={activeTab === tab ? '' : 'bg-card'}
            >
              {tab}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <Card key={user.id} className="bg-card shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center gap-4 p-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={user.photoURL || `https://i.pravatar.cc/150?u=${user.id}`} alt={user.name} data-ai-hint="person face" />
                <AvatarFallback>
                  {user.name.split(' ').map((n) => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-bold text-lg">{user.name}</h3>
                <p className="text-sm text-muted-foreground truncate">{user.email}</p>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">
                  KYC Status:
                </span>
                <Badge
                  variant="outline"
                  className={cn('border-transparent capitalize', kycStatusStyles[user.kycStatus])}
                >
                  <span className='mr-1.5 h-2 w-2 rounded-full bg-current'></span>
                  {user.kycStatus}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  User Status:
                </span>
                <span
                  className={cn('font-semibold text-sm', userStatusStyles[user.status])}
                >
                  {user.status}
                </span>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 grid grid-cols-2 gap-2">
                {user.kycStatus === 'Pending' ? (
                    <>
                        <Button variant="outline" className="w-full bg-green-100 text-green-700 hover:bg-green-200" onClick={() => handleStatusUpdate(user.id, 'Verified')}>Approve</Button>
                        <Button variant="outline" className="w-full bg-red-100 text-red-700 hover:bg-red-200" onClick={() => handleStatusUpdate(user.id, 'Rejected')}>Reject</Button>
                    </>
                ) : (
                    <>
                        <Button
                            variant="outline"
                            className="w-full"
                            onClick={() => handleStatusUpdate(user.id, user.status === 'Blocked' ? 'Active' : 'Blocked')}
                        >
                            {user.status === 'Blocked' ? 'Unblock' : 'Block'}
                        </Button>
                        <Button variant="outline" className="w-full bg-card">View Docs</Button>
                    </>
                )}
            </CardFooter>
          </Card>
        ))}
      </div>

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
