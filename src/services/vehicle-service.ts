
import { db } from '@/lib/firebase';
import { ref, onValue, push, set, get, child } from 'firebase/database';

export type Vehicle = {
  id: string;
  name: string;
  tag: string;
  type: 'bike' | 'scooter' | 'ev';
  imageUrl: string;
  imageHint: string;
  price: number;
  rating: number;
  reviews: number;
  range: string;
  features: string[];
  availability?: 'Available' | 'Unavailable';
};

export function subscribeToVehicles(callback: (vehicles: Vehicle[]) => void): () => void {
  const vehiclesRef = ref(db, 'vehicles');
  const unsubscribe = onValue(vehiclesRef, (snapshot) => {
    const data = snapshot.val();
    const vehiclesArray: Vehicle[] = data
      ? Object.keys(data).map(key => ({ id: key, ...data[key] }))
      : [];
    callback(vehiclesArray);
  });
  return unsubscribe;
}

export async function addVehicle(vehicle: Omit<Vehicle, 'id'>): Promise<void> {
  const vehiclesRef = ref(db, 'vehicles');
  const newVehicleRef = push(vehiclesRef);
  await set(newVehicleRef, vehicle);
}

export async function getVehicleById(vehicleId: string): Promise<Vehicle | null> {
    const dbRef = ref(db);
    try {
        const snapshot = await get(child(dbRef, `vehicles/${vehicleId}`));
        if (snapshot.exists()) {
            return { id: snapshot.key, ...snapshot.val() };
        } else {
            console.log("No data available");
            return null;
        }
    } catch (error) {
        console.error(error);
        return null;
    }
}
