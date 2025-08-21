import React, { createContext } from "react";

// Create the context
export const authDataContext = createContext();

// Context Provider Component
function AuthContext({ children }) {
  const serverUrl = "http://localhost:5000";

  const value = {
    serverUrl,
  };

  return (
    <authDataContext.Provider value={value}>
      {children}
    </authDataContext.Provider>
  );
}

export default AuthContext;
