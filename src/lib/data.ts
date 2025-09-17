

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
};

export const demoVehicles: Vehicle[] = [
    { id: '1', name: 'Royal Enfield Classic', tag: 'Popular', type: 'bike', imageUrl: 'https://picsum.photos/seed/bike1/800/600', imageHint: 'motorcycle classic', price: 120, rating: 4.5, reviews: 110, range: '25 km/L', features: ['ABS', 'Spoke Wheels'] },
    { id: '2', name: 'Honda Activa', tag: 'Best Value', type: 'scooter', imageUrl: 'https://picsum.photos/seed/scooter1/800/600', imageHint: 'scooter city', price: 80, rating: 4.2, reviews: 250, range: '45 km/L', features: ['Combi Brake System', 'LED Headlamp'] },
    { id: '3', name: 'EcoRide Pro', tag: 'Eco-friendly', type: 'ev', imageUrl: 'https://picsum.photos/seed/ev1/800/600', imageHint: 'electric scooter', price: 150, rating: 4.7, reviews: 125, range: '45 km/charge', features: ['GPS Tracking', 'Digital Display', 'Fast Charging'] },
    { id: '4', name: 'Bajaj Pulsar', tag: 'Sport', type: 'bike', imageUrl: 'https://picsum.photos/seed/bike2/800/600', imageHint: 'sport motorcycle', price: 110, rating: 4.3, reviews: 180, range: '35 km/L', features: ['Twin-Disc Brakes', 'Digital Console'] },
    { id: '5', name: 'TVS Jupiter', tag: 'Family', type: 'scooter', imageUrl: 'https://picsum.photos/seed/scooter2/800/600', imageHint: 'scooter family', price: 85, rating: 4.1, reviews: 210, range: '50 km/L', features: ['External Fuel Fill', 'Spacious Storage'] },
    { id: '6', name: 'Ola S1 Pro', tag: 'Featured', type: 'ev', imageUrl: 'https://picsum.photos/seed/ev2/800/600', imageHint: 'electric scooter modern', price: 160, rating: 4.7, reviews: 300, range: '180 km/charge', features: ['GPS Tracking', 'Large Touchscreen', 'Cruise Control'] },
];


export type Booking = {
  id: string;
  vehicleId: string;
  vehicleName: string;
  vehicleImage: string;
  vehicleImageHint: string;
  status: 'Approved' | 'On Review' | 'Completed' | 'Cancelled';
};

export const demoBookings: Booking[] = [
    { id: '1234567890', vehicleId: '2', vehicleName: 'Honda Activa', vehicleImage: 'https://picsum.photos/seed/scooter1/200/200', vehicleImageHint: 'scooter city', status: 'Approved' },
    { id: '9876543210', vehicleId: '3', vehicleName: 'EcoRide Pro', vehicleImage: 'https://picsum.photos/seed/ev1/200/200', vehicleImageHint: 'electric scooter', status: 'On Review' },
    { id: '1122334455', vehicleId: '5', vehicleName: 'TVS Jupiter', vehicleImage: 'https://picsum.photos/seed/scooter2/200/200', vehicleImageHint: 'scooter family', status: 'Completed' },
    { id: '5544332211', vehicleId: '1', vehicleName: 'Royal Enfield Classic', vehicleImage: 'https://picsum.photos/seed/bike1/200/200', vehicleImageHint: 'motorcycle classic', status: 'Cancelled' },
];
