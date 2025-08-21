"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaBars,
  FaTimes,
  FaShoppingCart,
  FaUser,
  FaBookReader,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { setQuery, clearQuery } from "@/redux/slices/searchSlice";
import {
  SignInButton,
  SignUpButton,
  SignOutButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import CategoriesDropdown from "./CategoriesDropdown";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const dispatch = useDispatch();
  const query = useSelector((state: RootState) => state.search.query);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-yellow-600 text-2xl font-extrabold"
        >
          <FaBookReader />
          <span>BookNest</span>
        </Link>

        {/* ---------------- DESKTOP ---------------- */}
        <div className="hidden lg:flex items-center gap-8 flex-1 justify-center text-gray-700 font-medium">
          <button className="hover:text-yellow-600 transition">Most Rated</button>
{/* Categories */}
<CategoriesDropdown />

          {/* 🔎 Search */}
          <div className="relative w-64">
            <input
              type="text"
              value={query}
              onChange={(e) => dispatch(setQuery(e.target.value))}
              placeholder="Search books..."
              className="w-full border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
            />
            {query && (
              <button
                onClick={() => dispatch(clearQuery())}
                className="absolute right-3 top-2 text-gray-500 hover:text-red-500"
              >
                ✕
              </button>
            )}
          </div>

          <Link
            href="/about"
            className={`hover:text-yellow-600 transition ${
              pathname === "/about" ? "text-yellow-600 font-semibold" : ""
            }`}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`hover:text-yellow-600 transition ${
              pathname === "/contact" ? "text-yellow-600 font-semibold" : ""
            }`}
          >
            Contact
          </Link>

          {/* Icons */}
          <Link href="/cart">
            <FaShoppingCart className="text-xl cursor-pointer hover:text-yellow-600 transition" />
          </Link>
          <Link href="/profile">
            <FaUser className="text-xl cursor-pointer hover:text-yellow-600 transition" />
          </Link>

          {/* Auth */}
          <SignedOut>
            <div className="flex gap-2">
              <SignInButton>
                <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton>
                <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
                  Sign Up
                </button>
              </SignUpButton>
            </div>
          </SignedOut>

          <SignedIn>
            <div className="flex items-center gap-3">
              <UserButton afterSignOutUrl="/" />
              <SignOutButton>
                <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">
                  Sign Out
                </button>
              </SignOutButton>
            </div>
          </SignedIn>
        </div>

        {/* ---------------- MID ---------------- */}
        <div className="hidden md:flex lg:hidden items-center gap-4 flex-1 justify-center">
          {/* 🔎 Search */}
          <div className="relative w-64">
            <input
              type="text"
              value={query}
              onChange={(e) => dispatch(setQuery(e.target.value))}
              placeholder="Search..."
              className="w-full border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
            />
            {query && (
              <button
                onClick={() => dispatch(clearQuery())}
                className="absolute right-3 top-2 text-gray-500 hover:text-red-500"
              >
                ✕
              </button>
            )}
          </div>

          <Link href="/cart">
            <FaShoppingCart className="text-xl cursor-pointer hover:text-yellow-600 transition" />
          </Link>
          <Link href="/profile">
            <FaUser className="text-xl cursor-pointer hover:text-yellow-600 transition" />
          </Link>

          <div
            className="text-2xl cursor-pointer text-gray-700"
            onClick={() => setMenuOpen(true)}
          >
            <FaBars />
          </div>
        </div>

        {/* ---------------- MOBILE ---------------- */}
        <div className="flex md:hidden items-center gap-4">
          <div
            className="text-2xl cursor-pointer text-gray-700"
            onClick={() => setMenuOpen(true)}
          >
            <FaBars />
          </div>
        </div>
      </div>

      {/* Overlay Sidebar */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex">
          {/* Sidebar */}
          <div className="bg-white w-72 p-6 flex flex-col gap-6 text-gray-700 font-medium h-full shadow-lg transform transition-transform duration-300 ease-in-out translate-x-0">
            {/* Close Btn */}
            <div
              className="self-end text-2xl cursor-pointer text-gray-600 hover:text-yellow-600"
              onClick={() => setMenuOpen(false)}
            >
              <FaTimes />
            </div>

            <button className="hover:text-yellow-600 transition">Most Rated</button>
{/* Categories */}
<CategoriesDropdown />

            {/* 🔎 Mobile Search */}
            <input
              type="text"
              value={query}
              onChange={(e) => dispatch(setQuery(e.target.value))}
              placeholder="Search books..."
              className="border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
            />

            <Link href="/about" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>

            <div className="flex gap-6 items-center">
              <Link href="/cart">
                <FaShoppingCart className="text-xl cursor-pointer hover:text-yellow-600 transition" />
              </Link>
              <Link href="/profile">
                <FaUser className="text-xl cursor-pointer hover:text-yellow-600 transition" />
              </Link>
            </div>

            {/* Auth */}
            <SignedOut>
              <div className="flex gap-2">
                <SignInButton>
                  <button className="flex-1 bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded text-white transition">
                    Sign In
                  </button>
                </SignInButton>
                <SignUpButton>
                  <button className="flex-1 bg-gray-700 hover:bg-gray-800 px-4 py-2 rounded text-white transition">
                    Sign Up
                  </button>
                </SignUpButton>
              </div>
            </SignedOut>

            <SignedIn>
              <UserButton afterSignOutUrl="/" />
              <SignOutButton>
                <button className="w-full bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white transition">
                  Sign Out
                </button>
              </SignOutButton>
            </SignedIn>
          </div>

          {/* Sidebar close when click outside */}
          <div className="flex-1" onClick={() => setMenuOpen(false)}></div>
        </div>
      )}
    </nav>
  );
}
