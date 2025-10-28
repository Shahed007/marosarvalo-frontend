"use client";

import React from "react";
import { Header } from "antd/es/layout/layout";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import MobileNavbar from "./MobileNavbar";
import { navItems } from "@/data/navbar";
import logo from "@/assets/logo.png";

const headerStyle: React.CSSProperties = {
  position: "fixed",
  top: 0,
  zIndex: 50,
  width: "100%",
  height: 70,
  backgroundColor: "#225A7F",
};

const Navbar = () => {
  const pathName = usePathname();

  return (
    <Header style={headerStyle}>
      <div className="custom-container h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={logo}
            width={140}
            height={50}
            alt="Logo"
            priority
            className="object-contain invert brightness-25 "
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = pathName === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-all duration-300 !text-white text-base font-medium hover:text-[#C3E0F7] ${
                  isActive ? "text-[#225A7F] font-semibold" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Login Button */}
            <Link href="/login"
               className="transition-all duration-300 !text-white text-base font-medium !bg-[#225A7F] hover:text-[#C3E0F7] "
               >
              Login
            </Link>
        </nav>

        {/* Mobile Navbar */}
        <div className="md:hidden">
          <MobileNavbar />
        </div>
      </div>
    </Header>
  );
};

export default Navbar;
