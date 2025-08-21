"use client";

import { useEffect, useState } from "react";
import booksData from "@/public/data/books.json";
import Image from "next/image";
import { motion } from "framer-motion";

interface Review {
  bookId: string;
  comment: string;
  date: string;
  user: string;
}

export default function Comments() {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("userActivity");
    if (stored) {
      const data = JSON.parse(stored);
      setReviews(data.reviews || []);
    }
  }, []);

  if (reviews.length === 0) {
    return <p className="text-gray-500">You haven't written any comments yet.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {reviews.map((r, idx) => {
        const book = (booksData as any[]).find((b) => b.id === r.bookId);
        return (
          <motion.div
            key={idx}
            whileHover={{ y: -3, scale: 1.01 }}
            className="bg-white rounded-2xl shadow-md p-4 transition"
          >
            <div className="flex items-center gap-3 mb-2">
              {book && (
                <div className="relative w-16 h-20 flex-shrink-0">
                  <Image src={book.image} alt={book.title} fill className="object-cover rounded-xl" />
                </div>
              )}
              <div>
                <p className="font-semibold text-gray-900">{book?.title}</p>
                <p className="text-gray-500 text-sm">by {book?.author}</p>
              </div>
            </div>
            <p className="text-gray-700 mb-2">{r.comment}</p>
            <p className="text-xs text-gray-400">{r.date}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
