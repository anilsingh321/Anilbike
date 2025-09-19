
import { db } from '@/lib/firebase';
import { ref, onValue, push, set } from 'firebase/database';

export type BookingStatus = 'Approved' | 'On Review' | 'Completed' | 'Cancelled';

export interface BookingData {
  userId: string;
  vehicleId: string;
  vehicleName: string;
  vehicleImage: string;
  vehicleImageHint: string;
  pickupDate: string; 
  status: BookingStatus;
  paymentMethod: string;
  totalAmount: number;
}

export interface Booking extends BookingData {
  id: string;
}

export async function addBooking(userId: string, bookingData: BookingData): Promise<string> {
  const userBookingsRef = ref(db, `bookings/${userId}`);
  const newBookingRef = push(userBookingsRef);
  await set(newBookingRef, bookingData);
  return newBookingRef.key as string;
}

export function subscribeToUserBookings(userId: string, callback: (bookings: Booking[]) => void): () => void {
  const userBookingsRef = ref(db, `bookings/${userId}`);
  
  const unsubscribe = onValue(userBookingsRef, (snapshot) => {
    const data = snapshot.val();
    const bookingsArray: Booking[] = data
      ? Object.keys(data).map(key => ({ id: key, ...data[key] }))
      : [];
    callback(bookingsArray.reverse()); // Show newest bookings first
  });

  return unsubscribe;
}

    