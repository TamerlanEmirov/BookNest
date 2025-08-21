"use client";

import { useState } from "react";
import FavoritesPage from "./favorites/page";
import OrdersPage from "./orders/page";
import ActivitiesPage from "./activities/page";
import { User, Package, Heart, Activity, Mail, Hash } from "lucide-react";

const tabs = [
  { name: "Profile", icon: User },
  { name: "Orders", icon: Package },
  { name: "Favorites", icon: Heart },
  { name: "Activities", icon: Activity },
] as const;

type Tab = (typeof tabs)[number]["name"];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>("Profile");

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Cover + Avatar */}
      <div className="relative w-full h-64 bg-gradient-to-r from-yellow-500 to-yellow-700">
        <div className="absolute -bottom-16 left-8 flex items-center gap-6">
          <div className="w-32 h-32 rounded-full bg-white shadow-lg flex items-center justify-center text-yellow-700 font-bold text-3xl">
            JD
          </div>
          <div className="text-white">
            <h1 className="text-3xl font-semibold">John Doe</h1>
            <p className="text-lg text-yellow-100">johndoe@example.com</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-12 pt-24 pb-12">
        {/* Tabs */}
        <div className="flex flex-wrap gap-4 border-b border-gray-200 pb-4 mb-8">
          {tabs.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => setActiveTab(name)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full font-medium transition ${
                activeTab === name
                  ? "bg-yellow-600 text-white shadow-md"
                  : "bg-gray-100 hover:bg-yellow-50 text-gray-700"
              }`}
            >
              <Icon size={18} />
              {name}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "Profile" && (
            <div className="bg-white shadow-md rounded-2xl p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Account Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border">
                  <User className="text-yellow-600" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Full Name</p>
                    <p className="font-semibold">John Doe</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border">
                  <Mail className="text-yellow-600" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-semibold">johndoe@example.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 border">
                  <Hash className="text-yellow-600" size={20} />
                  <div>
                    <p className="text-sm text-gray-500">User ID</p>
                    <p className="font-semibold">123456789</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "Orders" && <OrdersPage />}
          {activeTab === "Favorites" && <FavoritesPage />}
          {activeTab === "Activities" && <ActivitiesPage />}
        </div>
      </div>
    </div>
  );
}
