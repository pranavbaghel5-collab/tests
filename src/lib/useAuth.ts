import { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from './firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { OperationType, handleFirestoreError } from './firestoreUtils';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        if (currentUser.emailVerified || currentUser.isAnonymous) {
          // If the user's email is verified or anonymous, ensure their profile document exists in Firestore
          try {
            const userRef = doc(db, 'users', currentUser.uid);
            const userSnap = await getDoc(userRef);
            
            if (!userSnap.exists()) {
              // Create user profile if it doesn't exist
              await setDoc(userRef, {
                email: currentUser.email || 'guest@anonymous.local',
                displayName: currentUser.displayName || 'Guest User',
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
              });
            }
          } catch (error) {
            console.error("Error creating user profile:", error);
            // Non-critical, let them log in anyway
          }
          
          setUser(currentUser);
        } else {
          setUser(null); // Wait for verification
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { user, loading };
}
