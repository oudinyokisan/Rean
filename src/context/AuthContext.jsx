import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut as firebaseSignOut, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth, getUserProfile, saveUserProfile } from '@/lib/firebase';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = async (uid) => {
    const profileData = await getUserProfile(uid);
    setProfile(profileData || null);
    return profileData || null;
  };

  const refreshProfile = async () => {
    if (user?.uid) await loadProfile(user.uid);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setSession(firebaseUser ? { user: firebaseUser } : null);
      setUser(firebaseUser);
      if (firebaseUser) {
        await loadProfile(firebaseUser.uid);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signUp = async (email, password, fullName) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const newUser = userCredential.user;
      await updateProfile(newUser, { displayName: fullName });

      try {
        await saveUserProfile(newUser.uid, {
          full_name: fullName,
          student_id: '',
          email,
        });
      } catch (profileError) {
        console.warn('Profile save skipped:', profileError);
      }

      await loadProfile(newUser.uid);
      return { error: null };
    } catch (error) {
      console.error('Registration error:', error);
      const code = error?.code || '';
      const message = error?.message || 'Firebase authentication failed.';
      const friendlyMessage = code === 'auth/email-already-in-use'
        ? 'An account with this email already exists.'
        : code === 'auth/invalid-email'
          ? 'Please enter a valid email address.'
          : code === 'auth/operation-not-allowed'
            ? 'Email/password sign-up is not enabled in Firebase Authentication.'
            : code === 'auth/unauthorized-domain'
              ? 'This domain is not authorized in Firebase Authentication settings.'
              : code === 'auth/network-request-failed'
                ? 'Network issue. Please check your connection and try again.'
                : message;

      return { error: friendlyMessage };
    }
  };

  const signIn = async (email, password) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      if (result.user) {
        await loadProfile(result.user.uid);
      }
      return { error: null };
    } catch (error) {
      console.error('Login error:', error);
      const code = error?.code || '';
      const message = error?.message || 'Firebase authentication failed.';
      const friendlyMessage = code === 'auth/wrong-password'
        ? 'The password is incorrect.'
        : code === 'auth/user-not-found'
          ? 'No account was found with this email.'
          : code === 'auth/invalid-email'
            ? 'Please enter a valid email address.'
            : code === 'auth/too-many-requests'
              ? 'Too many attempts. Please wait a moment and try again.'
              : message;

      return { error: friendlyMessage };
    }
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
    setProfile(null);
    setUser(null);
    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{ session, user, profile, loading, signUp, signIn, signOut, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
