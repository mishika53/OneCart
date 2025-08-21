import React from "react";
import { createContext } from "react";

export const authDataContext = createContext();

const AuthProvider = ({ children }) => {
  const serverUrl = import.meta.env.VITE_SERVER_URL;


  return (
    <authDataContext.Provider value={{ serverUrl }}>
      {children}
    </authDataContext.Provider>
  );
};

export default AuthProvider;
