
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';

export default function BookingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4 text-center">
      <Calendar className="w-16 h-16 mb-4 text-primary" />
      <h1 className="text-3xl font-bold font-headline mb-2">Bookings</h1>
      <p className="text-muted-foreground mb-6">
        This page will show your past and upcoming bookings.
      </p>
      <Button asChild>
        <Link href="/home">Back to Home</Link>
      </Button>
    </div>
  );
}
