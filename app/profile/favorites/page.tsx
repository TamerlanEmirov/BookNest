"use client";

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { clearFavorites, setFavorites } from "@/redux/slices/favoritesSlice";
import BookCard from "@/components/books/BookCard";
import { Heart } from "lucide-react";

export default function FavoritesPage() {
  const favorites = useSelector((state: RootState) => state.favorites.items);
  const dispatch = useDispatch();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("favorites");
      if (saved) {
        dispatch(setFavorites(JSON.parse(saved)));
      }
    }
  }, [dispatch]);

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <Heart className="text-yellow-600" size={28} />
          <h2 className="text-3xl font-semibold text-gray-900">My Favorites</h2>
        </div>

        {favorites.length > 0 && (
          <button
            onClick={() => dispatch(clearFavorites())}
            className="px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition text-sm font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Content */}
      {favorites.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-md">
          <Heart className="mx-auto text-gray-400 mb-4" size={50} />
          <p className="text-gray-500 text-lg">
            You don’t have any favorite books yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {favorites.map((book) => (
            <BookCard
              key={book.id}
              id={book.id}
              name={book.name}
              author={book.author}
              price={book.price}
              image={book.image}
              description={book.description || ""}
            />
          ))}
        </div>
      )}
    </div>
  );
}
