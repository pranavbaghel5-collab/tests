import { useState, useEffect } from 'react';
import { collection, query, onSnapshot, doc, setDoc, updateDoc, deleteDoc, serverTimestamp, getDocs, orderBy } from 'firebase/firestore';
import { db, auth } from './firebase';
import { handleFirestoreError, OperationType } from './firestoreUtils';

export interface Trip {
  id: string;
  userId: string;
  title: string;
  destination: string;
  startDate?: string;
  endDate?: string;
  status: 'planning' | 'upcoming' | 'completed' | 'cancelled';
  coverImage?: string;
  createdAt: any;
  updatedAt: any;
}

export function useTrips(userId?: string) {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setTrips([]);
      setLoading(false);
      return;
    }

    // --- REFACTOR NOTE: REPLACED JSON WITH FIRESTORE --- 
    // Previously, trip data was mocked or fetched from a static local JSON file (e.g., /data/trips.json).
    // This approach has been entirely REMOVED and REPLACED with a dynamic Firebase Firestore integration.
    // The query below loads real user data from the cloud using a real-time listener (onSnapshot).
    // The UI will immediately update as data changes in the 'users/{userId}/trips' collection.
    // ----------------------------------------------------
    const tripsPath = `users/${userId}/trips`;
    const q = query(
      collection(db, tripsPath),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const results: Trip[] = [];
        snapshot.forEach((doc) => {
          results.push({ id: doc.id, ...doc.data() } as Trip);
        });
        setTrips(results);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setLoading(false);
        setError(err.message);
        handleFirestoreError(err, OperationType.LIST, tripsPath);
      }
    );

    return () => unsubscribe();
  }, [userId]);

  const addTrip = async (tripData: Omit<Trip, 'id' | 'createdAt' | 'updatedAt' | 'userId'>) => {
    if (!userId) return;
    
    // --- REFACTOR NOTE --- 
    // Replaced static array push (`trips.push(...)`) with an actual Firestore Database Write.
    const tripsPath = `users/${userId}/trips`;
    try {
      const newTripRef = doc(collection(db, tripsPath));
      await setDoc(newTripRef, {
        ...tripData,
        userId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, tripsPath);
    }
  };

  const updateTripStatus = async (tripId: string, status: Trip['status']) => {
    if (!userId) return;
    const tripPath = `users/${userId}/trips/${tripId}`;
    try {
      await updateDoc(doc(db, tripPath), {
        status,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, tripPath);
    }
  };

  const deleteTrip = async (tripId: string) => {
    if (!userId) return;
    const tripPath = `users/${userId}/trips/${tripId}`;
    try {
      // Replaced local array filtering with Firestore delete operation
      await deleteDoc(doc(db, tripPath));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, tripPath);
    }
  };

  return { trips, loading, error, addTrip, updateTripStatus, deleteTrip };
}
