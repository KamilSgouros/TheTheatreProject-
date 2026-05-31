import React, { createContext, useState } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null);

  const [reservations, setReservations] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  // 🔐 LOGIN
  const login = async (email, password) => {
    try {
      const res = await fetch('http://192.168.1.51:5000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await res.json();

      console.log("LOGIN DATA:", data);

      if (!res.ok) {
        alert(data.error);
        return;
      }

      // ✅ SAVE TOKEN ONLY IN MEMORY
      setUserToken(data.token);

    } catch (err) {
      console.error("Login error:", err);
    }
  };

  // 📝 REGISTER
  const register = async (email, password) => {
    try {
      const res = await fetch('http://192.168.1.51:5000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error);
        return;
      }

      alert('User registered successfully');

    } catch (err) {
      console.error(err);
    }
  };

  // 🚪 LOGOUT
  const logout = () => {
    setUserToken(null);
    setReservations([]);
  };

  return (
    <AuthContext.Provider
      value={{
        userToken,
        login,
        register,
        logout,
        reservations,
        setReservations,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};