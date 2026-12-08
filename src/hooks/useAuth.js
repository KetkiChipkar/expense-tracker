import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase';

// Plain object so React re-renders when the name or verified status changes
const toUser = (u) =>
  u
    ? {
        uid: u.uid,
        name: u.displayName || u.email.split('@')[0],
        email: u.email,
        photoURL: u.photoURL,
        emailVerified: u.emailVerified,
      }
    : null;

const MESSAGES = {
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/user-not-found': 'Incorrect email or password.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Password is too weak. Use at least 8 characters.',
  'auth/too-many-requests': 'Too many attempts. Please wait a few minutes and try again.',
  'auth/network-request-failed': 'Network error. Check your connection and try again.',
};
const friendly = (err) => MESSAGES[err?.code] || 'Something went wrong. Please try again.';

const NOT_CONFIGURED = {
  error: 'Sign-in is not set up yet. Add your Firebase keys to the .env file (see README).',
};

// Every action resolves to {} on success or { error: '...' } so forms can show the message
export default function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!auth) return undefined;
    return onAuthStateChanged(auth, (u) => {
      setUser(toUser(u));
      setLoading(false);
    });
  }, []);

  const logIn = useCallback(async ({ email, password, remember }) => {
    if (!auth) return NOT_CONFIGURED;
    try {
      // "Remember me" = stay signed in after closing the browser; otherwise only for this tab session
      await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence);
      await signInWithEmailAndPassword(auth, email.trim(), password);
      return {};
    } catch (err) {
      return { error: friendly(err) };
    }
  }, []);

  const signUp = useCallback(async ({ name, email, password }) => {
    if (!auth) return NOT_CONFIGURED;
    try {
      const { user: created } = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(created, { displayName: name });
      setUser(toUser(auth.currentUser)); // pick up the new name
      await sendEmailVerification(created).catch(() => {});
      return {};
    } catch (err) {
      return { error: friendly(err) };
    }
  }, []);

  const resetPassword = useCallback(async (email) => {
    if (!auth) return NOT_CONFIGURED;
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch (err) {
      // An unknown email is reported as success so the form cannot be used to find out who has an account
      if (err?.code !== 'auth/user-not-found') return { error: friendly(err) };
    }
    return {};
  }, []);

  const updateName = useCallback(async (name) => {
    if (!auth?.currentUser) return NOT_CONFIGURED;
    try {
      await updateProfile(auth.currentUser, { displayName: name });
      setUser(toUser(auth.currentUser));
      return {};
    } catch (err) {
      return { error: friendly(err) };
    }
  }, []);

  const resendVerification = useCallback(async () => {
    if (!auth?.currentUser) return NOT_CONFIGURED;
    try {
      await sendEmailVerification(auth.currentUser);
      return {};
    } catch (err) {
      return { error: friendly(err) };
    }
  }, []);

  const logOut = useCallback(() => (auth ? signOut(auth) : Promise.resolve()), []);

  const actions = useMemo(
    () => ({ logIn, signUp, resetPassword, updateName, resendVerification, logOut }),
    [logIn, signUp, resetPassword, updateName, resendVerification, logOut],
  );

  return { user, loading, ...actions };
}
