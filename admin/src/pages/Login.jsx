import React, { useState, useContext } from "react";
import Logo from "../assets/logo.png";
import axios from "axios";
import { IoEyeOutline, IoEyeSharp } from "react-icons/io5";
import { authDataContext } from "../context/AuthContext";
import { adminDataContext } from "../context/AdminContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); // ✅ Correct usage

  const { serverUrl } = useContext(authDataContext);
  const { getAdmin } = useContext(adminDataContext); // ✅ Now available from context

  const AdminLogin = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/adminlogin`,
        { email, password },
        { withCredentials: true }
      );
      console.log(result.data);
      await getAdmin(); // ✅ No argument needed
      alert("Admin logged in successfully!");
      navigate("/"); // ✅ Navigate after login
    } catch (error) {
      console.error("Login error:", error);
     // alert("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className='w-[100vw] h-[100vh] bg-gradient-to-l from-[#141414] to-[#0c2025] text-white flex flex-col items-center justify-start'>
      <div className='w-full h-[80px] flex items-center justify-start px-[30px] gap-[10px]'>
        <img className="w-[40px]" src={Logo} alt="Logo" />
        <h1 className="text-[22px] font-sans">Onecart</h1>
      </div>

      <div className="w-full h-[100px] flex flex-col items-center justify-center gap-[10px]">
        <span className="text-[25px] font-semibold">Login Page</span>
        <span className="text-[16px]">Welcome to Onecart, apply to admin login</span>
      </div>

      <div className='max-w-[600px] w-[90%] h-[500px] bg-[#00000025] border border-[#96969635] backdrop-blur-2xl rounded-lg shadow-lg flex items-center justify-center'>
        <form onSubmit={AdminLogin} className="w-[90%] h-[90%] flex flex-col items-center justify-start gap-[20px]">
          <div className="w-[90%] h-[400px] flex flex-col items-center justify-center gap-[15px] relative">
            <input
              type="text"
              placeholder="Email (optional)"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="w-full h-[50px] border-2 border-[#96969635] backdrop-blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-5 font-semibold"
            />
            <div className="w-full relative">
              <input
                type={show ? "text" : "password"}
                placeholder="Password"
                required
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                className="w-full h-[50px] border-2 border-[#96969635] backdrop-blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-5 font-semibold"
              />
              {show ? (
                <IoEyeSharp
                  className="w-[20px] h-[20px] cursor-pointer absolute right-4 top-[50%] -translate-y-1/2"
                  onClick={() => setShow(prev => !prev)}
                />
              ) : (
                <IoEyeOutline
                  className="w-[20px] h-[20px] cursor-pointer absolute right-4 top-[50%] -translate-y-1/2"
                  onClick={() => setShow(prev => !prev)}
                />
              )}
            </div>
            <button
              type="submit"
              className="w-full h-[50px] bg-[#6060f5] rounded-lg flex items-center justify-center mt-[20px] text-[17px] font-semibold"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
