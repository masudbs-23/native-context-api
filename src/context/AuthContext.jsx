import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(undefined);

// Dummy data for testing
const dummyUsers = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password456'
  }
];

const dummyOTP = '123456';
let pendingRegistration = null;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email, password) => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundUser = dummyUsers.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      setIsLoading(false);
      return { success: true, message: 'Login successful!' };
    } else {
      setIsLoading(false);
      return { success: false, message: 'Invalid email or password' };
    }
  };

  const register = async (email, password) => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    const existingUser = dummyUsers.find(u => u.email === email);
    if (existingUser) {
      setIsLoading(false);
      return { success: false, message: 'User already exists with this email' };
    }
    
    // Store pending registration for OTP verification
    pendingRegistration = { email, password };
    
    setIsLoading(false);
    return { success: true, message: 'Registration successful! Please verify your OTP.' };
  };

  const sendOTP = async (email) => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsLoading(false);
    return { success: true, message: `OTP sent to ${email}` };
  };

  const verifyOTP = async (otp) => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (otp === dummyOTP) {
      // Auto-login after successful OTP verification
      if (pendingRegistration) {
        const newUser = {
          id: (dummyUsers.length + 1).toString(),
          name: pendingRegistration.email.split('@')[0], // Use email prefix as name
          email: pendingRegistration.email,
          password: pendingRegistration.password
        };
        
        dummyUsers.push(newUser);
        const { password: _, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);
        pendingRegistration = null;
      }
      
      setIsLoading(false);
      return { success: true, message: 'OTP verified successfully!' };
    } else {
      setIsLoading(false);
      return { success: false, message: 'Invalid OTP' };
    }
  };

  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    verifyOTP,
    logout,
    sendOTP
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
