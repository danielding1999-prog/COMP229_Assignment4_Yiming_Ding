import { useState } from 'react';
import { apiRequest } from './api';
import { AuthContext } from './auth-context';

function getStoredSession() {
  try {
    const token = localStorage.getItem('portfolio-token');
    const user = JSON.parse(localStorage.getItem('portfolio-user') || 'null');
    if (!token || !user) return null;

    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    if (payload.exp * 1000 <= Date.now()) {
      localStorage.removeItem('portfolio-token');
      localStorage.removeItem('portfolio-user');
      return null;
    }
    return { token, user };
  } catch {
    localStorage.removeItem('portfolio-token');
    localStorage.removeItem('portfolio-user');
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(getStoredSession);

  const login = async (credentials) => {
    const result = await apiRequest('/auth/signin', { method: 'POST', body: credentials });
    localStorage.setItem('portfolio-token', result.token);
    localStorage.setItem('portfolio-user', JSON.stringify(result.user));
    setSession({ token: result.token, user: result.user });
  };

  const signup = (details) => apiRequest('/api/users', { method: 'POST', body: details });

  const logout = async () => {
    try {
      if (session?.token) {
        await apiRequest('/auth/signout', { method: 'POST', token: session.token });
      }
    } finally {
      localStorage.removeItem('portfolio-token');
      localStorage.removeItem('portfolio-user');
      setSession(null);
    }
  };

  const value = {
    user: session?.user ?? null,
    token: session?.token ?? null,
    isAdmin: session?.user?.role === 'admin',
    login,
    signup,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
