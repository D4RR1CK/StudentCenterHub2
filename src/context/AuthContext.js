import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // ── MOCK USER ──────────────────────────────────────────────────
  // Hardcoded so the app skips login and goes straight to HomeScreen.
  // When your backend is ready, replace this whole file with the
  // real version that calls authAPI.login() and uses SecureStore.
  const [user, setUser] = useState({
    name:       'Daniel Mwale',
    student_id: 'MU/2024/001',
    email:      'daniel@mu.ac.zm',
    phone:      '+260 977 000 001',
  });

  const loading = false; // no loading needed — user is already set

  function logout() {
    setUser(null); // tapping Sign Out still works
  }

  return (
    <AuthContext.Provider value={{ user, loading, login: () => {}, register: () => {}, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);