import axios from "axios";
import React, { createContext, useContext, useEffect, useState } from "react";
import { authDataContext } from "./AuthContext";

export const adminDataContext = createContext();

function AdminContext({ children }) {
  const [adminData, setAdminData] = useState(() => {
    // Optional: Load from localStorage if you want persistence
    const stored = localStorage.getItem("adminData");
    return stored ? JSON.parse(stored) : null;
  });

  const [loading, setLoading] = useState(true);
  const { serverUrl } = useContext(authDataContext);

  const getAdmin = async () => {
    try {
      const result = await axios.get(serverUrl + "/api/user/getadmin", {
        withCredentials: true,
      });

      setAdminData(result.data);
      // Optional: Uncomment below line if you want persistence
      // localStorage.setItem("adminData", JSON.stringify(result.data));
      console.log("Admin data fetched:", result.data);
    } catch (error) {
      setAdminData(null);
      // Optional: localStorage.removeItem("adminData");
      console.log("Error fetching admin:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAdmin();
  }, []);

  return (
    <adminDataContext.Provider value={{ adminData, setAdminData, loading }}>
      {children}
    </adminDataContext.Provider>
  );
}

export default AdminContext;
