/**
 * Auth Store — Zustand
 *
 * Manages authentication state, user profile, and auth operations.
 */
import { create } from 'zustand';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  GoogleAuthProvider,
  signInWithCredential,
  User as FirebaseUser,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { auth, db } from '../config/firebase.config';
import { UserProfile, UserRole } from '../types/user.types';

interface AuthStore {
  user: UserProfile | null;
  firebaseUser: FirebaseUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  initialize: () => () => void;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  loginWithGoogle: (idToken: string) => Promise<void>;
  setRole: (role: UserRole, subjects: string[]) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null,
  firebaseUser: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  /**
   * Initialize auth listener. Call once in root layout.
   * Returns unsubscribe function for cleanup.
   */
  initialize: () => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));

          if (userDoc.exists()) {
            const userData = userDoc.data() as UserProfile;

            // Update last login
            await updateDoc(doc(db, 'users', firebaseUser.uid), {
              lastLogin: serverTimestamp(),
            });

            set({
              user: { ...userData, uid: firebaseUser.uid },
              firebaseUser,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            // User exists in Auth but not Firestore — needs role selection
            set({
              user: null,
              firebaseUser,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          }
        } catch (error) {
          console.error('Error fetching user profile:', error);
          set({
            user: null,
            firebaseUser,
            isAuthenticated: true,
            isLoading: false,
            error: 'Failed to load profile',
          });
        }
      } else {
        set({
          user: null,
          firebaseUser: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      }
    });

    return unsubscribe;
  },

  /**
   * Email/password login.
   */
  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // onAuthStateChanged will handle the rest
    } catch (error: unknown) {
      const message = getFirebaseErrorMessage(error);
      set({ isLoading: false, error: message });
      throw new Error(message);
    }
  },

  /**
   * Email/password signup. Does NOT create Firestore doc yet — that happens in setRole.
   */
  signup: async (email, password, name) => {
    set({ isLoading: true, error: null });
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      // Store name temporarily — will be saved to Firestore in setRole
      set({
        firebaseUser: credential.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error: unknown) {
      const message = getFirebaseErrorMessage(error);
      set({ isLoading: false, error: message });
      throw new Error(message);
    }
  },

  /**
   * Google OAuth login.
   */
  loginWithGoogle: async (idToken) => {
    set({ isLoading: true, error: null });
    try {
      const credential = GoogleAuthProvider.credential(idToken);
      await signInWithCredential(auth, credential);
      // onAuthStateChanged will handle the rest
    } catch (error: unknown) {
      const message = getFirebaseErrorMessage(error);
      set({ isLoading: false, error: message });
      throw new Error(message);
    }
  },

  /**
   * Set user role and subjects after signup. Creates Firestore user document.
   */
  setRole: async (role, subjects) => {
    const { firebaseUser } = get();
    if (!firebaseUser) throw new Error('No authenticated user');

    set({ isLoading: true, error: null });
    try {
      const userProfile: UserProfile = {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName ?? firebaseUser.email?.split('@')[0] ?? 'User',
        email: firebaseUser.email ?? '',
        role,
        avatar: firebaseUser.photoURL,
        subjects,
        createdAt: Timestamp.now(),
        lastLogin: Timestamp.now(),
        streak: 0,
        totalPoints: 0,
        badges: [],
        studyInterests: null,
      };

      await setDoc(doc(db, 'users', firebaseUser.uid), userProfile);

      set({
        user: userProfile,
        isLoading: false,
        error: null,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to set role';
      set({ isLoading: false, error: message });
      throw new Error(message);
    }
  },

  /**
   * Send password reset email.
   */
  resetPassword: async (email) => {
    set({ isLoading: true, error: null });
    try {
      await sendPasswordResetEmail(auth, email);
      set({ isLoading: false });
    } catch (error: unknown) {
      const message = getFirebaseErrorMessage(error);
      set({ isLoading: false, error: message });
      throw new Error(message);
    }
  },

  /**
   * Sign out.
   */
  logout: async () => {
    try {
      await signOut(auth);
      set({
        user: null,
        firebaseUser: null,
        isAuthenticated: false,
        error: null,
      });
    } catch (error: unknown) {
      console.error('Logout error:', error);
    }
  },

  /**
   * Update user profile in Firestore.
   */
  updateProfile: async (data) => {
    const { user } = get();
    if (!user) throw new Error('No user logged in');

    try {
      await updateDoc(doc(db, 'users', user.uid), {
        ...data,
      });
      set({ user: { ...user, ...data } });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Failed to update profile';
      set({ error: message });
      throw new Error(message);
    }
  },

  clearError: () => set({ error: null }),
}));

/**
 * Convert Firebase auth error codes to user-friendly messages.
 */
function getFirebaseErrorMessage(error: unknown): string {
  const code = (error as { code?: string }).code ?? '';
  const errorMessages: Record<string, string> = {
    'auth/email-already-in-use': 'This email is already registered. Try logging in instead.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/user-disabled': 'This account has been disabled. Contact support.',
    'auth/user-not-found': 'No account found with this email. Please sign up.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/weak-password': 'Password is too weak. Use at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
    'auth/network-request-failed': 'Network error. Please check your connection.',
    'auth/popup-closed-by-user': 'Sign-in was cancelled.',
    'auth/invalid-credential': 'Invalid email or password. Please try again.',
  };

  return errorMessages[code] ?? 'An unexpected error occurred. Please try again.';
}
