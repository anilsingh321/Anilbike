
'use client';

import React, { useState } from 'react';
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  User as UserIcon,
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

const users = [
  {
    id: '1234567890',
    name: 'Sophia Clark',
    avatarUrl: 'https://i.pravatar.cc/150?u=sophia',
    kycStatus: 'Verified',
    userStatus: 'Active',
  },
  {
    id: '9876543210',
    name: 'Ethan Carter',
    avatarUrl: 'https://i.pravatar.cc/150?u=ethan',
    kycStatus: 'Pending',
    userStatus: 'Active',
  },
  {
    id: '5678901234',
    name: 'Olivia Bennett',
    avatarUrl: 'https://i.pravatar.cc/150?u=olivia',
    kycStatus: 'Verified',
    userStatus: 'Blocked',
  },
  {
    id: '3456789012',
    name: 'Liam Foster',
    avatarUrl: 'https://i.pravatar.cc/150?u=liam',
    kycStatus: 'Rejected',
    userStatus: 'Active',
  },
  {
    id: '7890123456',
    name: 'Ava Harper',
    avatarUrl: 'https://i.pravatar.cc/150?u=ava',
    kycStatus: 'Verified',
    userStatus: 'Active',
  },
  {
    id: '2345678901',
    name: 'Noah King',
    avatarUrl: 'https://i.pravatar.cc/150?u=noah',
    kycStatus: 'Pending',
    userStatus: 'Active',
  },
];

const statusStyles: {
  [key: string]: { kyc: string; user: string; block: string };
} = {
  Verified: {
    kyc: 'bg-green-100 text-green-800',
    user: '',
    block: '',
  },
  Pending: {
    kyc: 'bg-yellow-100 text-yellow-800',
    user: '',
    block: '',
  },
  Rejected: {
    kyc: 'bg-red-100 text-red-800',
    user: '',
    block: '',
  },
  Active: {
    kyc: '',
    user: 'text-green-600',
    block: 'bg-red-100 text-red-700 hover:bg-red-200',
  },
  Blocked: {
    kyc: '',
    user: 'text-red-600',
    block: 'bg-green-100 text-green-700 hover:bg-green-200',
  },
};

const adminAvatar = placeholderImages.find(p => p.id === 'admin-avatar');

export default function UsersPage() {
  const [activeTab, setActiveTab] = useState('All');

  const filteredUsers = users.filter((user) => {
    if (activeTab === 'All') return true;
    return user.userStatus === activeTab;
  });

  return (
    <div className="flex-1 p-8 pt-6 space-y-6 bg-background">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Users</h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search users..." className="pl-10 w-64 bg-card" />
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
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add User
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <Card key={user.id} className="bg-card shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center gap-4 p-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="person face" />
                <AvatarFallback>
                  {user.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-bold text-lg">{user.name}</h3>
                <p className="text-sm text-muted-foreground">ID: {user.id}</p>
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">
                  KYC Status:
                </span>
                <Badge
                  variant="outline"
                  className={cn('border-transparent capitalize', statusStyles[user.kycStatus]?.kyc)}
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
                  className={cn('font-semibold text-sm', statusStyles[user.userStatus]?.user)}
                >
                  {user.userStatus}
                </span>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className={cn('w-full', statusStyles[user.userStatus]?.block)}
              >
                {user.userStatus === 'Blocked' ? 'Unblock' : 'Block'}
              </Button>
              <Button variant="outline" className="w-full bg-card">View</Button>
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
            <PaginationLink href="#">2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">3</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
             <PaginationLink href="#">10</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
