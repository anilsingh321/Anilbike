import { db } from '@/lib/firebase';
import { ref, onValue, set, update } from 'firebase/database';

export type User = {
    id: string;
    name: string;
    email: string;
    photoURL: string | null;
    kycStatus: 'Pending' | 'Verified' | 'Rejected';
    status: 'Active' | 'Blocked';
    aadhaarFrontUrl?: string;
    aadhaarBackUrl?: string;
};

export function subscribeToUsers(callback: (users: User[]) => void): () => void {
  const usersRef = ref(db, 'users');
  
  const unsubscribe = onValue(usersRef, (snapshot) => {
    const data = snapshot.val();
    const usersArray: User[] = data
      ? Object.keys(data).map(key => ({ id: key, ...data[key] }))
      : [];
    callback(usersArray);
  });

  return unsubscribe;
}

export async function upsertUser(userId: string, userData: Partial<User>): Promise<void> {
  const userRef = ref(db, `users/${userId}`);
  await set(userRef, {
      ...userData,
      id: userId, // ensure id is part of the object
  });
}

export async function updateUser(userId: string, updates: Partial<User>): Promise<void> {
    const userRef = ref(db, `users/${userId}`);
    await update(userRef, updates);
}
