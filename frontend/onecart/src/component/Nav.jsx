import React, { useContext, useState } from "react";
import logo from "../assets/logo.png"
import { FaSearch } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { userDataContext } from "../context/UserContext";
import { IoSearchCircle } from "react-icons/io5";
import { IoMdHome } from "react-icons/io";
import { IoIosContact } from "react-icons/io";
import { MdCollections } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { authDataContext } from "../context/TempName";
import { shopDataContext } from "../context/ShopContext";

function Nav() {
    let {getCurrentUser, userData} = useContext(userDataContext)
    let {serverUrl} = useContext(authDataContext)
    let {showSearch, setShowSearch,search,setSearch,getCartCount}=useContext(shopDataContext)
    let [showProfile, setShowProfile]=useState(false)
    let navigate = useNavigate()

    const handleLogout = async () =>
    {
        try{
            const result = await axios.get(serverUrl + "/api/auth/logout",{withCredentials:true})
            console.log(result.data)
            getCurrentUser()
        }
        catch (error)
        {
            console.log(error)
        }
    }
    
    return (
        <div className="w-[100vw] h-[70px] bg-[#ecfafaec] z-10 fixed top-0 flex items-center justify-between px-[30px] shadow-md shadow-black ">
<div className="w-[30%] flex items-center justify-start gap-[10px]">
<img src={logo} alt="" className="w-[30px]"></img>
<h1 className="text-[25px] text-[black] font-sans">OneCart</h1>
</div>
<div className="w-[40%] hidden md:flex">
    <ul className=" flex items-center justify-center gap-[19px] text-white">
        <li className="text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[20px] rounded-2xl"
        onClick={()=> navigate("/")}>HOME</li>
        <li className="text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[20px] rounded-2xl"
         onClick={()=> navigate("/collections")}>COLLECTIONS</li>
        <li className="text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[20px] rounded-2xl"
         onClick={()=> navigate("/about")}>ABOUT</li>
        <li className="text-[15px] hover:bg-slate-500 cursor-pointer bg-[#000000c9] py-[10px] px-[20px] rounded-2xl"
         onClick={()=> navigate("/contact")}>CONTACT</li>
    </ul>
</div>
<div className="w-[30%] flex items-center justify-end gap-[20px]">
{!showSearch && <FaSearch className="w-[30px] h-[38px] text-[#000000] cursor-pointer"
onClick={()=>{setShowSearch(prev=>!prev);navigate("/collections")}}/>}
{showSearch && <IoSearchCircle className="w-[30px] h-[38px] text-[#000000] cursor-pointer"
onClick={()=>setShowSearch(prev=>!prev)}/>}
{!userData && <FaUserCircle className="w-[30px] h-[38px] text-[#000000] cursor-pointer" onClick={()=> setShowProfile(prev=>!prev)} />}
{userData && <div className="w-[30px] h-[30px] bg-[#080808] text-[white] rounded-full flex items-center justify-center cursor-pointer" onClick={()=>setShowProfile(prev=>!prev)}>{userData?.name.slice(0,1)}</div>}
<FaCartShopping className="w-[30px] h-[38px] text-[#000000] cursor-pointer hidden md:block"
onClick={()=> navigate("/cart")} />
<p className="absolute w-[18px] h-[18px] items-center justify-center bg-black px-[5px] py-[2px] text-white rounded-full text-[9px] top-[10px] right-[23px] hidden md:block">{getCartCount}</p>
</div>
{showSearch &&  <div className="w-[100%] h-[80px] bg-[#d8f6f9dd] absolute top-[100%] left-0 right-0 flex items-center justify-center">
    <input type="text" className="lg:w-[50%] w-[80%] h-[60%] bg-[#233533] rounded-[30px] px-[50px] placeholder:text-white text-[white] text-[18px]" 
    placeholder="search here" onChange={(e)=>{setSearch(e.target.value)}} value={search}></input>
</div>}

{showProfile&& <div className="absolute w-[220px] h-[150px] bg-[#000000d7] top-[110%] right-[4%] border-[1px] border-[#aaa9a9] rounded-[10px] z-10">
    <ul  className="w-[100%] h-[100%] flex items-start justify-around flex-col text-[17px] py-[10px] text-[white]">
        {!userData && <li className="w-[100%] hover:bg-[#2f2f2f] px-[15px] py-[10px] cursor-pointer" onClick={() => {
            navigate("/login");
            setShowProfile(false);
        }}>Login</li>}
       {userData&& <li className="w-[100%] hover:bg-[#2f2f2f] px-[15px] py-[10px] cursor-pointer" >LogOut</li>}
        <li className="w-[100%] hover:bg-[#2f2f2f] px-[15px] py-[10px] cursor-pointer"
        >Orders</li>
        <li className="w-[100%] hover:bg-[#2f2f2f] px-[15px] py-[10px] cursor-pointer"
        onClick={()=>{navigate("/about");setShowProfile(false)}}>About</li>
    </ul>
</div>}
<div className="w-[100px] h-[90px] flex items-center justify-between px-[20px] text-[12px] fixed bottom-0 left-0 bg-[#191818] md:hidden">
    <button className="text-[white] flex items-center justify-center flex-col gap-[2px]"><IoMdHome
    className="w-[25px] h-[25px] text-[white] md:hidden"
    onClick={()=>navigate("/")} />Home</button>
     <button className="text-[white] flex items-center justify-center flex-col gap-[2px]"><MdCollections
    className="w-[25px] h-[25px] text-[white] md:hidden"
    onClick={()=>navigate("/collections")} />Collections</button>
     <button className="text-[white] flex items-center justify-center flex-col gap-[2px]"><IoIosContact 
    className="w-[25px] h-[25px] text-[white] md:hidden"
    onClick={()=>navigate("/contact")} />Contact</button>
     <button className="text-[white] flex items-center justify-center flex-col gap-[2px]"
     onClick={()=>navigate("/cart")}><FaCartShopping
    className="w-[25px] h-[25px] text-[white] md:hidden"
    onClick={()=>navigate("/cart")} />Cart</button>
    <p className="absolute w-[18px] h-[18px] flex items-center
    justify-center bg-white px-[15px] py-[2px] text-black
    font-semibold rounded-full text-[9px] top-[18px] right-[18px]">{getCartCount()}</p>
</div>
        </div>
    )
}

export default Nav


// import React, { useContext, useState } from "react";
// import logo from "../assets/logo.png"
// import { FaSearch } from "react-icons/fa";
// import { FaUserCircle } from "react-icons/fa";
// import { FaCartShopping } from "react-icons/fa6";
// import { userDataContext } from "../context/UserContext";
// import { IoSearchCircle } from "react-icons/io5";

// function Nav() {
//     let { userData } = useContext(userDataContext);
//     let [showSearch, setShowSearch] = useState(false);
//     let [showProfile, setShowProfile] = useState(false);

//     return (
//         <div className="w-full h-[70px] bg-[#ecfafaec] fixed top-0 left-0 z-10 shadow-md shadow-black flex items-center justify-between px-6">
            
//             {/* Logo Section */}
//             <div className="flex items-center gap-3">
//                 <img src={logo} alt="logo" className="w-[30px]" />
//                 <h1 className="text-[28px] font-bold text-black font-sans tracking-wide">OneCart</h1>
//             </div>

//             {/* Navigation Menu */}
//             <ul className="hidden md:flex items-center justify-center gap-6 text-white font-sans">
//                 {["HOME", "COLLECTIONS", "ABOUT", "CONTACT"].map((item) => (
//                     <li
//                         key={item}
//                         className="text-[16px] font-medium hover:bg-slate-700 hover:text-[#d8f6f9] transition duration-200 cursor-pointer bg-[#222] py-2 px-5 rounded-2xl"
//                     >
//                         {item}
//                     </li>
//                 ))}
//             </ul>

//             {/* Icons at Top Right */}
//             <div className="absolute top-3 right-6 flex items-center gap-5 z-20">
//                 {!showSearch ? (
//                     <FaSearch
//                         className="w-6 h-6 text-black cursor-pointer"
//                         onClick={() => setShowSearch((prev) => !prev)}
//                     />
//                 ) : (
//                     <IoSearchCircle
//                         className="w-6 h-6 text-black cursor-pointer"
//                         onClick={() => setShowSearch((prev) => !prev)}
//                     />
//                 )}

//                 {!userData ? (
//                     <FaUserCircle className="w-7 h-7 text-black cursor-pointer" />
//                 ) : (
//                     <div
//                         className="w-[30px] h-[30px] bg-black text-white rounded-full flex items-center justify-center cursor-pointer"
//                         onClick={() => setShowProfile((prev) => !prev)}
//                     >
//                         {userData?.name.slice(0, 1)}
//                     </div>
//                 )}

//                 <div className="relative">
//                     <FaCartShopping className="w-7 h-7 text-black cursor-pointer" />
//                     <p className="absolute -top-2 -right-2 w-[18px] h-[18px] flex items-center justify-center bg-black text-white rounded-full text-[10px]">
//                         10
//                     </p>
//                 </div>
//             </div>

//             {/* Search Input */}
//             {showSearch && (
//                 <div className="absolute w-full h-[80px] bg-[#d8f6f9dd] top-full left-0 flex items-center justify-center z-10">
//                     <input
//                         className="w-1/2 h-[60%] bg-[#233533] rounded-[30px] px-8 placeholder:text-white text-white text-[18px]"
//                         placeholder="Search here"
//                     />
//                 </div>
//             )}

//             {/* Profile Dropdown */}
//             {showProfile && (
//                 <div className="absolute w-[220px] h-[150px] bg-[#000000d7] top-[80px] right-6 border border-[#aaa9a9] rounded-[10px] z-30 flex flex-col items-end p-3">
//                     <button
//                         className="text-white bg-red-500 px-2 py-1 rounded mb-2"
//                         onClick={() => setShowProfile(false)}
//                     >
//                         Close
//                     </button>
//                     <div className="text-white">Hello, {userData?.name}</div>
//                     {/* Add more profile options if needed */}
//                 </div>
//             )}
//         </div>
//     );
// }

// export default Nav;
