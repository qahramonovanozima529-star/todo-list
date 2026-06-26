import { auth, db } from "@/src/lib/firebase";
import type { UserProfile } from "@/src/types";
import {
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { useRouter } from "next/router";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

type RegisterInput = {
  nickname: string;
  email: string;
  phone: string;
  password: string;
};

type AuthContextValue = {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  registerUser: (input: RegisterInput) => Promise<void>;
  loginUser: (email: string, password: string) => Promise<void>;
  logoutUser: () => Promise<void>;
  updateUserProfile: (values: Pick<UserProfile, "nickname" | "phone">) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const profileSnap = await getDoc(doc(db, "users", currentUser.uid));
        setProfile(profileSnap.exists() ? (profileSnap.data() as UserProfile) : null);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      profile,
      loading,
      async registerUser(input) {
        const credential = await createUserWithEmailAndPassword(auth, input.email, input.password);
        await updateProfile(credential.user, { displayName: input.nickname });

        const newProfile: UserProfile = {
          uid: credential.user.uid,
          nickname: input.nickname,
          email: input.email,
          phone: input.phone,
        };

        await setDoc(doc(db, "users", credential.user.uid), {
          ...newProfile,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setProfile(newProfile);
      },
      async loginUser(email, password) {
        await signInWithEmailAndPassword(auth, email, password);
      },
      async logoutUser() {
        await signOut(auth);
      },
      async updateUserProfile(values) {
        if (!user) return;
        await updateProfile(user, { displayName: values.nickname });
        await updateDoc(doc(db, "users", user.uid), {
          ...values,
          updatedAt: serverTimestamp(),
        });
        setProfile((current) => (current ? { ...current, ...values } : current));
      },
    }),
    [loading, profile, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}

export function useRequireAuth() {
  const router = useRouter();
  const authContext = useAuth();

  useEffect(() => {
    if (!authContext.loading && !authContext.user) {
      void router.replace("/login");
    }
  }, [authContext.loading, authContext.user, router]);

  return authContext;
}
