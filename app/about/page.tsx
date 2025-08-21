"use client";

import React from "react";

const team = [
  { name: "Alice Johnson", role: "CEO & Founder", img: "/images/team1.jpg" },
  { name: "Bob Smith", role: "Lead Curator", img: "/images/team2.jpg" },
  { name: "Clara White", role: "Web Developer", img: "/images/team3.jpg" },
];

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-16">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">About Our Library</h1>
          <p className="text-gray-700 text-lg leading-relaxed">
            We bring you the finest collection of books, carefully curated for every reader. 
            Explore, discover, and fall in love with reading all over again.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            Our mission is to make knowledge accessible and engaging through a modern digital experience.
          </p>
        </div>
        <img 
          src="/images/library-hero.jpg" 
          alt="Library" 
          className="w-full md:w-1/2 h-80 object-cover rounded-2xl shadow-xl"
        />
      </section>

      {/* Team Section */}
      <section className="space-y-8">
        <h2 className="text-3xl font-semibold text-gray-900 mb-6">Meet the Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition">
              <img src={member.img} alt={member.name} className="w-32 h-32 mx-auto rounded-full object-cover mb-4 shadow-md" />
              <h3 className="font-semibold text-xl text-gray-900">{member.name}</h3>
              <p className="text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-emerald-50 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-inner">
        <div className="flex-1 space-y-4">
          <h2 className="text-3xl font-semibold text-gray-900">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            We strive to create an immersive reading experience where books come alive. 
            From classic literature to modern bestsellers, our library is a gateway to knowledge.
          </p>
        </div>
        <img src="/images/mission.jpg" alt="Mission" className="w-full md:w-1/3 h-48 object-cover rounded-2xl shadow-md" />
      </section>
    </div>
  );
}
