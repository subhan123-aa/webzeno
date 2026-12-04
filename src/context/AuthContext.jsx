import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [adminProfile, setAdminProfile] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(Boolean(isFirebaseConfigured));
  const [authError, setAuthError] = useState('');
  const loginInFlightRef = useRef(false);

  const verifyAdminDoc = useCallback(async (firebaseUser) => {
    if (!firebaseUser || !db) {
      setUser(null);
      setAdminProfile(null);
      setIsAdmin(false);
      return { ok: false, message: 'Firebase is not initialized.' };
    }

    try {
      // Force-refresh token on verification so Firestore/Storage receive up-to-date auth claims
      await firebaseUser.getIdToken(true);

      const adminRef = doc(db, 'admins', firebaseUser.uid);
      const snap = await getDoc(adminRef);

      if (!snap.exists()) {
        await firebaseSignOut(auth);
        setUser(null);
        setAdminProfile(null);
        setIsAdmin(false);
        const msg = `Access denied: Admin document admins/${firebaseUser.uid} was not found for ${firebaseUser.email || 'this account'}.`;
        setAuthError(msg);
        return { ok: false, message: msg };
      }

      const data = snap.data() || {};
      const authEmail = (firebaseUser.email || '').trim().toLowerCase();
      const docEmail = (data.email || '').trim().toLowerCase();

      if (data.active !== true) {
        await firebaseSignOut(auth);
        setUser(null);
        setAdminProfile(null);
        setIsAdmin(false);
        const msg = `Access denied: Admin account (${firebaseUser.email}) is inactive (active must be true).`;
        setAuthError(msg);
        return { ok: false, message: msg };
      }

      if (data.role !== 'admin') {
        await firebaseSignOut(auth);
        setUser(null);
        setAdminProfile(null);
        setIsAdmin(false);
        const msg = `Access denied: Account (${firebaseUser.email}) does not have role "admin".`;
        setAuthError(msg);
        return { ok: false, message: msg };
      }

      if (docEmail && authEmail && docEmail !== authEmail) {
        await firebaseSignOut(auth);
        setUser(null);
        setAdminProfile(null);
        setIsAdmin(false);
        const msg = `Access denied: Admin record email mismatch for UID ${firebaseUser.uid}.`;
        setAuthError(msg);
        return { ok: false, message: msg };
      }

      setUser(firebaseUser);
      setAdminProfile(data);
      setIsAdmin(true);
      setAuthError('');
      return { ok: true, message: '' };
    } catch (error) {
      try {
        await firebaseSignOut(auth);
      } catch {
        // ignore signOut failure
      }
      setUser(null);
      setAdminProfile(null);
      setIsAdmin(false);

      const isPermDenied =
        error?.code === 'permission-denied' ||
        (error?.message || '').toLowerCase().includes('insufficient permissions');

      const msg = isPermDenied
        ? `Firestore permission denied when reading admins/${firebaseUser.uid}. Deploy firestore.rules to project webzeno-18d67 so authenticated users can read their own admins/{uid} document.`
        : error?.message || 'Failed to verify administrator permissions.';

      setAuthError(msg);
      return { ok: false, message: msg };
    }
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (loginInFlightRef.current) {
        return;
      }

      setLoading(true);
      if (firebaseUser) {
        await verifyAdminDoc(firebaseUser);
      } else {
        setUser(null);
        setAdminProfile(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [verifyAdminDoc]);

  const login = async (email, password) => {
    if (!isFirebaseConfigured || !auth) {
      throw new Error(
        'Firebase Web SDK is not configured. Add your webzeno-18d67 keys in .env first.',
      );
    }

    setAuthError('');
    loginInFlightRef.current = true;
    try {
      const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
      const result = await verifyAdminDoc(credential.user);
      if (!result.ok) {
        throw new Error(result.message);
      }
      return credential.user;
    } finally {
      loginInFlightRef.current = false;
    }
  };

  const logout = async () => {
    setAuthError('');
    if (auth) {
      await firebaseSignOut(auth);
    }
    setUser(null);
    setAdminProfile(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        adminProfile,
        isAdmin,
        loading,
        authError,
        isConfigured: isFirebaseConfigured,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
