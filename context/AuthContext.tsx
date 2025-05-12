import React, { createContext, useState, useContext, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

// Mock user data for demonstration
const MOCK_USERS = {
  'user@example.com': {
    id: '1',
    email: 'user@example.com',
    password: 'password123',
    name: 'John Doe',
    role: 'viewer',
    profileImage: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
    subscription: null,
  },
  'uploader@example.com': {
    id: '2',
    email: 'uploader@example.com',
    password: 'password123',
    name: 'Sarah Creator',
    role: 'uploader',
    profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    subscription: {
      type: 'monthly',
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
  },
  'admin@example.com': {
    id: '3',
    email: 'admin@example.com',
    password: 'password123',
    name: 'Admin User',
    role: 'admin',
    profileImage: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg',
    subscription: {
      type: 'monthly',
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
  },
};

export type UserSubscription = {
  type: 'weekly' | 'monthly';
  expiryDate: string;
};

export type UserRole = 'viewer' | 'uploader' | 'admin';

export type User = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  profileImage: string | null;
  subscription: UserSubscription | null;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (data: { email: string; password: string; name: string }) => Promise<void>;
  signOut: () => Promise<void>;
  updateUser: (data: Partial<User>) => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  signIn: async () => {},
  signUp: async () => {},
  signOut: async () => {},
  updateUser: async () => {},
});

// Mock storage for web platform
const webStorage = new Map<string, string>();

const storeData = async (key: string, value: string) => {
  if (Platform.OS === 'web') {
    webStorage.set(key, value);
  } else {
    await SecureStore.setItemAsync(key, value);
  }
};

const getData = async (key: string) => {
  if (Platform.OS === 'web') {
    return webStorage.get(key) || null;
  }
  return await SecureStore.getItemAsync(key);
};

const removeData = async (key: string) => {
  if (Platform.OS === 'web') {
    webStorage.delete(key);
  } else {
    await SecureStore.deleteItemAsync(key);
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if the user is already logged in
    const bootstrapAsync = async () => {
      try {
        const userString = await getData('user');
        if (userString) {
          setUser(JSON.parse(userString));
        }
      } catch (e) {
        console.log('Failed to load user from storage', e);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  const signIn = async (email: string, password: string) => {
    // For demo purposes, we'll use mock authentication
    const mockUser = MOCK_USERS[email as keyof typeof MOCK_USERS];
    
    if (!mockUser || mockUser.password !== password) {
      throw new Error('Invalid credentials');
    }
    
    const { password: _, ...userWithoutPassword } = mockUser;
    setUser(userWithoutPassword);
    await storeData('user', JSON.stringify(userWithoutPassword));
  };

  const signUp = async (data: { email: string; password: string; name: string }) => {
    // In a real app, this would be an API call to create a user
    // For demo, we'll simulate creating a user and signing in
    const newUser: User = {
      id: Math.floor(Math.random() * 1000).toString(),
      email: data.email,
      name: data.name,
      role: 'viewer',
      profileImage: null,
      subscription: null,
    };
    
    setUser(newUser);
    await storeData('user', JSON.stringify(newUser));
  };

  const signOut = async () => {
    await removeData('user');
    setUser(null);
  };

  const updateUser = async (data: Partial<User>) => {
    if (!user) return;
    
    const updatedUser = { ...user, ...data };
    setUser(updatedUser);
    await storeData('user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        signIn,
        signUp,
        signOut,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);