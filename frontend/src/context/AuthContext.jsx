import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Try importing firebase modules gracefully to avoid build errors if keys are unset
let authInstance = null;
let googleProvider = null;

try {
  const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "",
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "",
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "",
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
    appId: import.meta.env.VITE_FIREBASE_APP_ID || ""
  };
  
  if (firebaseConfig.apiKey) {
    const { initializeApp } = await import('firebase/app');
    const { getAuth, GoogleAuthProvider } = await import('firebase/auth');
    const app = initializeApp(firebaseConfig);
    authInstance = getAuth(app);
    googleProvider = new GoogleAuthProvider();
    console.log("Firebase Auth initialized successfully.");
  }
} catch (e) {
  console.warn("Firebase not configured or import failed. Mock Auth sandbox active.", e.message);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sync user state on load
  useEffect(() => {
    if (authInstance) {
      const { onAuthStateChanged } = import('firebase/auth');
      const unsubscribe = authInstance.onAuthStateChanged((firebaseUser) => {
        if (firebaseUser) {
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || firebaseUser.email.split('@')[0],
            photoURL: firebaseUser.photoURL || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
            isMock: false
          });
        } else {
          setUser(null);
        }
        setLoading(false);
      });
      return () => unsubscribe();
    } else {
      // Local Storage mock session load
      const savedMock = localStorage.getItem("skillora_mock_user");
      if (savedMock) {
        setUser(JSON.parse(savedMock));
      }
      setLoading(false);
    }
  }, []);

  const signup = async (email, password, displayName) => {
    if (authInstance) {
      const { createUserWithEmailAndPassword, updateProfile } = await import('firebase/auth');
      const res = await createUserWithEmailAndPassword(authInstance, email, password);
      await updateProfile(res.user, { displayName });
      return res.user;
    } else {
      // Mock signup
      const mockUser = {
        uid: `mock_${Date.now()}`,
        email,
        displayName: displayName || email.split('@')[0],
        photoURL: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
        isMock: true
      };
      localStorage.setItem("skillora_mock_user", JSON.stringify(mockUser));
      setUser(mockUser);
      return mockUser;
    }
  };

  const login = async (email, password) => {
    if (authInstance) {
      const { signInWithEmailAndPassword } = await import('firebase/auth');
      const res = await signInWithEmailAndPassword(authInstance, email, password);
      return res.user;
    } else {
      // Mock login
      const mockUser = {
        uid: "mock_sandbox_user",
        email,
        displayName: email.split('@')[0] || "Placement Graduate",
        photoURL: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
        isMock: true
      };
      localStorage.setItem("skillora_mock_user", JSON.stringify(mockUser));
      setUser(mockUser);
      return mockUser;
    }
  };

  const logout = async () => {
    if (authInstance) {
      const { signOut } = await import('firebase/auth');
      await signOut(authInstance);
    } else {
      localStorage.removeItem("skillora_mock_user");
      setUser(null);
    }
  };

  const getToken = async () => {
    if (authInstance && authInstance.currentUser) {
      return await authInstance.currentUser.getIdToken();
    }
    return `mock_token_${user?.uid || 'guest'}`;
  };

  const value = {
    user,
    loading,
    signup,
    login,
    logout,
    getToken
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
