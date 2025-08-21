"use client";

import { useState, useEffect } from "react";
import { Book } from "@/types/types";
import booksData from "@/public/data/books.json";
import BookList from "@/components/activities/BookList";
import Comments from "@/components/activities/Comments";

interface Review {
  bookId: string;
  comment: string;
  date: string;
  user: string;
}

export interface UserActivity {
  readBooks: string[];
  reviews: Review[];
  currentlyReading: string[];
  wantToRead: string[];
  finished: string[];
}

export default function ActivitiesPage() {
  const [activity, setActivity] = useState<UserActivity>({
    readBooks: [],
    reviews: [],
    currentlyReading: [],
    wantToRead: [],
    finished: [],
  });

  const [activeTab, setActiveTab] = useState<"books" | "comments">("books");

  useEffect(() => {
    const stored = localStorage.getItem("userActivity");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setActivity({
          readBooks: parsed.readBooks ?? [],
          reviews: parsed.reviews ?? [],
          currentlyReading: parsed.currentlyReading ?? [],
          wantToRead: parsed.wantToRead ?? [],
          finished: parsed.finished ?? [],
        });
      } catch {
        console.warn("Invalid userActivity in localStorage");
      }
    }
  }, []);

  return (
    <div className="w-[100%] mx-auto p-6 space-y-8">
      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-200 mb-6">
        {["books", "comments"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-5 py-2 font-semibold rounded-t-xl transition ${
              activeTab === tab
                ? "bg-white shadow text-gray-900"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab === "books" ? "My Books" : "My Comments"}
          </button>
        ))}
      </div>

      {/* Render correct component */}
      {activeTab === "books" ? (
        <BookList
          activity={activity}
          books={booksData as Book[]}
          setActivity={setActivity} // ✅ İndi burada göndərilir
        />
      ) : (
        <Comments activity={activity} books={booksData as Book[]} />
      )}
    </div>
  );
}
