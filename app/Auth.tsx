import { createContext, useContext, useState } from 'react';
import { supabase } from './supabase';

type User = {
  id: string;
  username: string;
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<string | null>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>(null as any);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (username: string, password: string) => {
    setLoading(true);

    const { data, error } = await supabase
      .from('user') 
      .select('id, username, password')
      .eq('username', username)
      .single();

    if (error || !data || data.password !== password) {
      setLoading(false);
      return 'Invalid username or password';
    }

    setUser({ id: data.id, username: data.username });
    setLoading(false);
    return null;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
