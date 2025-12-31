// import {Children, createContext, ReactNode, useContext, useState} from 'react';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';

// interface User {
//   id: string;
//   phone: string;
//   firstName?: string;
//   lastName?: string;
//   email?: string;
// }

// interface AuthContextType {
//   isAuthenticated: boolean;
//   user: User | null;
//   token: string | null;
//   loading: boolean;
//   sendOtp: (phone: string) => Promise<string>;
//   verifyOtp: (sessionId: string, otp: string, phone: string) => Promise<User>;

//   completeProfile: (
//     phone: string,
//     firstName: string,
//     lastName: string,
//     email: string,
//   ) => Promise<void>;
//   logout: () => Promise<void>;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// interface AuthProviderProps {
//   children: ReactNode;
// }

// export const AuthProvider: React.FC<AuthProviderProps> = ({children}) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [user, setUser] = useState<User | null>(null);
//   const [token, setToken] = useState<string | null>(null);
//   const [loading, setLoading] = useState(true);

//   const sendOtp = async (phone: string) => {
//     const response = await axios.post(
//       'http://192.168.0.113:3000/api/auth/send-otp',
//       {phone},
//     );
//     return response.data.sessionId;
//   };

//   const verifyOtp = async (sessionId: string, otp: string, phone: string) => {
//     const response = await axios.post(
//       'http://192.168.0.113:3000/api/auth/verify-otp',
//       {sessionId, otp, phone},
//     );

//     const {token: newToken, user: userData} = response.data;

//     if (newToken) {
//       await AsyncStorage.setItem('authToken', newToken);
//       setToken(newToken);
//       setUser(userData);
//       setIsAuthenticated(true);
//     } else {
//       throw new Error('Token not recieved from server');
//     }

//     return userData;
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         isAuthenticated,
//         user,
//         token,
//         loading,
//         sendOtp,
//         verifyOtp,
//         // logout,
//         // completeProfile,
//       }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = (): AuthContextType => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('Use auth must be used within an AuthProvider');
//   }
//   return context;
// };



import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  phone: string;
  firstName?: string;
  lastName?: string;
  email?: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;

  sendOtp: (phone: string) => Promise<string>;
  verifyOtp: (sessionId: string, otp: string, phone: string) => Promise<User>;

  completeProfile: (
    phone: string,
    firstName: string,
    lastName: string,
    email: string
  ) => Promise<void>;

  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const BASE_URL = "http://192.168.0.113:3000/api/auth";

  // 🔥 Restore token automatically when app starts
  useEffect(() => {
    const loadUser = async () => {
      const savedToken = await AsyncStorage.getItem("authToken");
      if (savedToken) {
        setToken(savedToken);
        setIsAuthenticated(true);

        // Fetch user info
        try {
          const userRes = await axios.get(`${BASE_URL}/me`, {
            headers: { Authorization: `Bearer ${savedToken}` },
          });
          setUser(userRes.data.user);
        } catch (e) {
          console.log("Failed fetching user:", e);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  // 🔹 SEND OTP
  const sendOtp = async (phone: string) => {
    const response = await axios.post(`${BASE_URL}/send-otp`, { phone });
    return response.data.sessionId;
  };

  // 🔹 VERIFY OTP
  const verifyOtp = async (sessionId: string, otp: string, phone: string) => {
    const response = await axios.post(`${BASE_URL}/verify-otp`, {
      sessionId,
      otp,
      phone,
    });

    const { token: newToken, user: userData } = response.data;

    await AsyncStorage.setItem("authToken", newToken);
    setToken(newToken);
    setUser(userData);
    setIsAuthenticated(true);

    return userData;
  };

  // 🔹 COMPLETE PROFILE
  const completeProfile = async (
    phone: string,
    firstName: string,
    lastName: string,
    email: string
  ) => {
    if (!token) return;

    const response = await axios.post(
      `${BASE_URL}/complete-profile`,
      { phone, firstName, lastName, email },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setUser(response.data.user);
  };

  // 🔥 LOGOUT
  const logout = async () => {
    await AsyncStorage.removeItem("authToken");
    setIsAuthenticated(false);
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        token,
        loading,
        sendOtp,
        verifyOtp,
        logout,
        completeProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
