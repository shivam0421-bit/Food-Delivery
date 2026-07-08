import React, { createContext, useContext, useEffect, useState } from 'react';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider, firebaseEnabled } from '../firebase/config';

const AuthContext = createContext(null);
const DEMO_SESSION_KEY = 'quickbite_demo_session';
const DEMO_PHONE_KEY = 'quickbite_phone';
const DEMO_OTP = '123456';

const readStoredPhone = () => {
  if (typeof window === 'undefined') return '';
  return window.sessionStorage.getItem(DEMO_PHONE_KEY) || '';
};

const persistPhone = (phone) => {
  if (typeof window === 'undefined') return;
  if (phone) {
    window.sessionStorage.setItem(DEMO_PHONE_KEY, phone);
  } else {
    window.sessionStorage.removeItem(DEMO_PHONE_KEY);
  }
};

const readStoredSession = () => {
  if (typeof window === 'undefined') return null;
  const raw = window.sessionStorage.getItem(DEMO_SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const persistSession = (userData, profileData) => {
  if (typeof window === 'undefined') return;
  window.sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify({ user: userData, profile: profileData }));
};

const clearSession = () => {
  if (typeof window === 'undefined') return;
  window.sessionStorage.removeItem(DEMO_SESSION_KEY);
};

const updateStoredSession = (userData, profileData) => {
  if (typeof window === 'undefined') return;
  const current = readStoredSession();
  window.sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify({
    ...(current || {}),
    user: userData || current?.user || null,
    profile: profileData || current?.profile || null
  }));
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const syncUserProfile = async (firebaseUser, phoneOverride = '') => {
    if (!firebaseUser || !db) {
      setProfile(null);
      return;
    }

    const phoneNumber = firebaseUser.phoneNumber || phoneOverride || readStoredPhone();
    persistPhone(phoneNumber);

    const docRef = doc(db, 'users', firebaseUser.uid);
    const docSnap = await getDoc(docRef);
    const profileData = {
      uid: firebaseUser.uid,
      name: firebaseUser.displayName || 'QuickBite User',
      email: firebaseUser.email || '',
      phone: phoneNumber || '',
      photoURL:
        firebaseUser.photoURL ||
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'user',
      createdAt: serverTimestamp(),
      addresses: []
    };

    if (docSnap.exists()) {
      const existing = docSnap.data();
      const mergedProfile = {
        ...existing,
        ...profileData,
        phone: phoneNumber || existing.phone || '',
        name: existing.name || profileData.name,
        email: existing.email || profileData.email,
        photoURL: existing.photoURL || profileData.photoURL,
        updatedAt: serverTimestamp()
      };
      await setDoc(docRef, mergedProfile, { merge: true });
      setProfile(mergedProfile);
    } else {
      await setDoc(docRef, profileData, { merge: true });
      setProfile(profileData);
    }
  };

  useEffect(() => {
    const storedSession = readStoredSession();
    if (storedSession) {
      setUser(storedSession.user);
      setProfile(storedSession.profile);
      setLoading(false);
      return undefined;
    }

    if (!firebaseEnabled || !auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await syncUserProfile(currentUser, readStoredPhone());
      } else {
        persistPhone('');
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    if (!firebaseEnabled || !auth || !googleProvider) {
      throw new Error('Firebase is not configured. Cannot log in with Google.');
    }

    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await syncUserProfile(result.user);
    } catch (error) {
      console.error('Google Auth Failure', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // DEVELOPMENT MODE: replace this demo OTP flow with a real provider later.
  const loginWithPhone = async (phoneNumber) => {
    if (!phoneNumber || !/^[6-9]\d{9}$/.test(phoneNumber)) {
      throw new Error('Please enter a valid 10-digit mobile number.');
    }

    const demoUser = {
      uid: `demo-${Date.now()}`,
      phoneNumber: `+91${phoneNumber}`
    };
    const demoProfile = {
      uid: demoUser.uid,
      name: 'QuickBite Demo User',
      email: '',
      phone: demoUser.phoneNumber,
      photoURL:
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
      role: 'user',
      addresses: [],
      isDemoUser: true
    };

    persistPhone(demoUser.phoneNumber);
    persistSession(demoUser, demoProfile);
    setUser(demoUser);
    setProfile(demoProfile);
    return { verificationId: 'demo-verification-id', code: DEMO_OTP };
  };

  const logout = async () => {
    clearSession();
    persistPhone('');
    setUser(null);
    setProfile(null);
    if (firebaseEnabled && auth) {
      try {
        await signOut(auth);
      } catch (error) {
        console.error('Sign Out Failure', error);
      }
    }
  };

  const updateProfile = (updater) => {
    setProfile((currentProfile) => {
      const nextProfile = typeof updater === 'function' ? updater(currentProfile) : updater;
      if (nextProfile) {
        updateStoredSession(user, nextProfile);
      }
      return nextProfile;
    });
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, loginWithGoogle, loginWithPhone, logout, setProfile, updateProfile }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
