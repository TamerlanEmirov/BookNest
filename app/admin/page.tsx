"use client";

import React, { useState, useEffect } from "react";
import {
  BookOpen,
  ShoppingCart,
  Settings,
  Bell,
  Search,
  ChevronDown,
} from "lucide-react";
import BooksPage, { Book } from "@/components/admin/BooksPage";
import OrdersPage from "@/components/admin/OrdersPage";

export default function AdminLayout() {
  const [active, setActive] = useState<"books" | "orders" | "settings">("books");
  const [books, setBooks] = useState<Book[]>([]);

  // Məsələn, books.json faylından fetch edə bilərsən
  useEffect(() => {
    fetch("/data/books.json")
      .then((res) => res.json())
      .then((data) => setBooks(data))
      .catch((err) => console.error("Failed to fetch books:", err));
  }, []);

  const nav = [
    { key: "books", label: "Books", icon: BookOpen },
    { key: "orders", label: "Orders", icon: ShoppingCart },
    { key: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="flex h-screen w-screen bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 flex flex-col">
        <div className="h-16 flex items-center justify-center border-b border-gray-200 dark:border-neutral-800">
          <h1 className="font-bold text-xl text-yellow-600">BookNest Admin</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {nav.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActive(key as any)}
              className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-left transition-colors ${
                active === key
                  ? "bg-yellow-600 text-white shadow-md"
                  : "hover:bg-gray-100 dark:hover:bg-neutral-800"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{label}</span>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-200 dark:border-neutral-800 text-xs text-gray-500 dark:text-gray-400">
          © 2025 BookNest
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 border-b border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 w-full max-w-md bg-gray-100 dark:bg-neutral-800 rounded-full px-4 py-2">
            <Search className="h-4 w-4 text-gray-400" />
            <input
              placeholder="Search..."
              className="flex-1 bg-transparent outline-none text-sm"
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800">
              <Bell className="h-5 w-5" />
            </button>
            <button className="flex items-center gap-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800">
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700" />
              <span className="hidden sm:inline text-sm font-medium">Admin</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-neutral-900 p-6">
          {active === "books" && <BooksPage books={books} setBooks={setBooks} />}
          {active === "orders" && <OrdersPage />}
          {active === "settings" && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}

function SettingsPage() {
  return (
    <div className="w-full h-full">
      <h2 className="text-2xl font-semibold mb-6">Settings</h2>
      <p className="text-gray-500">Burada ayarlar gələcək...</p>
    </div>
  );
}
