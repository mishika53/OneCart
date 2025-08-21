import React from "react";
import logo from "../assets/logo.png";

function Footer() {
  return (
    <footer className="w-full md:h-[36vh] h-[21vh] mb-[77px] md:mb-0 bg-[#dbfcfcec]">
      <div className="w-full md:h-[30vh] h-[15vh] flex items-center justify-center md:px-[50px] px-[5px]">
        
        {/* Logo & Description */}
        <div className="md:w-[30%] w-[35%] h-full flex flex-col items-start justify-center gap-[5px]">
          <div className="flex items-center gap-[5px] mt-[10px] md:mt-[40px]">
            <img src={logo} alt="OneCart logo" className="md:w-[40px] md:h-[40px] w-[30px] h-[30px]" />
            <p className="text-[19px] md:text-[20px] text-black font-semibold">OneCart</p>
          </div>
          <p className="text-[15px] text-[#1e2223] hidden md:block">
            OneCart is your all-in-one online shopping destination, offering top-quality
            products, unbeatable deals, and fast delivery — all backed by trusted
            service designed to make your life easier every day.
          </p>
          <p className="text-[15px] text-[#1e2223] flex md:hidden">
            Fast, Easy, Reliable — OneCart Shopping
          </p>
        </div>

        {/* Company Links */}
        <div className="md:w-[25%] w-[30%] h-full flex flex-col items-center justify-center text-center">
          <p className="text-[19px] md:text-[20px] text-[#1e2223] font-sans mt-[10px] md:mt-[40px]">COMPANY</p>
          <ul>
            <li className="text-[15px] text-[#1e2223] hidden md:block cursor-pointer">Home</li>
            <li className="text-[15px] text-[#1e2223] cursor-pointer">About us</li>
            <li className="text-[15px] text-[#1e2223] cursor-pointer">Delivery</li>
            <li className="text-[15px] text-[#1e2223] cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="w-[40%] h-full flex flex-col items-center justify-center text-center">
          <p className="text-[19px] md:text-[20px] text-[#1e2223] font-sans mt-[10px] md:mt-[40px]">GET IN TOUCH</p>
          <ul>
            <li className="text-[15px] text-[#1e2223] hidden md:block cursor-pointer">+91-987456321</li>
            <li className="text-[15px] text-[#1e2223] cursor-pointer">contact@onecart.com</li>
            <li className="text-[15px] text-[#1e2223] cursor-pointer">+1-123-789-456</li>
            <li className="text-[15px] text-[#1e2223] cursor-pointer">admin@onecart.com</li>
          </ul>
        </div>
        <div className="w-[100%] h-[1px] bg-slate-400"></div>
        <div className="w-[100%] h-[5vh] bg-[#dbfcfcec] flex items-center
        justify-center">
            Copyright 2025@onecart.com-all rights reserved
        </div>

      </div>
    </footer>
  );
}

export default Footer;
