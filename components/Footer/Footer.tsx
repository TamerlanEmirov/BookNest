// components/Footer.tsx
"use client";

import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-yellow-600 text-white px-3 py-6 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo and About */}
        <div>
          <h2 className="text-2xl font-extrabold">BookNest</h2>
          <p className="text-sm mt-3 text-yellow-100">
            BookNest kitabsevərlərin evi — oxu, paylaş, kəşf et və yeni
            kitablarla tanış ol.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Keçidlər</h3>
          <ul className="space-y-2 text-yellow-100 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Most Rated
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Categories
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Bizi izləyin</h3>
          <div className="flex space-x-4 text-yellow-100">
            <a href="#" className="hover:text-white transition">
              <FaFacebook size={20} />
            </a>
            <a href="#" className="hover:text-white transition">
              <FaInstagram size={20} />
            </a>
            <a href="#" className="hover:text-white transition">
              <FaTwitter size={20} />
            </a>
            <a href="#" className="hover:text-white transition">
              <FaYoutube size={20} />
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Abunə olun</h3>
          <form className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="Email adresiniz"
              className="px-3 py-2 text-sm rounded bg-yellow-100 text-gray-800 placeholder-gray-600 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-white text-yellow-600 font-medium px-3 py-2 rounded text-sm hover:bg-gray-200 transition"
            >
              Abunə ol
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 border-t border-yellow-500 pt-4 text-center text-yellow-100 text-sm">
        © {new Date().getFullYear()} BookNest. Bütün hüquqlar qorunur.
      </div>
    </footer>
  );
}
