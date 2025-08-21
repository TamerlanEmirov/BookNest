"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import booksData from "@/public/data/books.json";

type Review = {
  user: string;
  comment: string;
  date: string;
  bookId: string;
  rating: number;
};

type Book = {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  image: string;
  rating?: number;
};

export default function DetailsPage() {
  const { id } = useParams();
  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newComment, setNewComment] = useState("");
  const [newRating, setNewRating] = useState(0);
  const [expandedReviews, setExpandedReviews] = useState<{ [key: number]: boolean }>({});

  const storageKey = "userActivity";

  useEffect(() => {
    const foundBook = (booksData as Book[]).find((b) => b.id === id);
    if (foundBook) setBook(foundBook);

    const stored = localStorage.getItem(storageKey);
    if (stored) {
      const activity = JSON.parse(stored);
      const bookReviews = activity.reviews?.filter((r: Review) => r.bookId === id) || [];
      setReviews(bookReviews);

      if (!activity.readBooks) activity.readBooks = [];
      if (!activity.readBooks.includes(id)) {
        activity.readBooks.push(id);
        localStorage.setItem(storageKey, JSON.stringify(activity));
      }
    } else {
      localStorage.setItem(storageKey, JSON.stringify({ readBooks: [id], reviews: [] }));
    }
  }, [id]);

  const handleAddReview = () => {
    if (!newComment.trim() || newRating === 0) return;

    const newReview: Review = {
      bookId: id!,
      user: "Guest",
      comment: newComment,
      rating: newRating,
      date: new Date().toLocaleDateString(),
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    setNewComment("");
    setNewRating(0);

    const stored = localStorage.getItem(storageKey);
    let activity = stored ? JSON.parse(stored) : { readBooks: [], reviews: [] };
    if (!activity.reviews) activity.reviews = [];
    activity.reviews.unshift(newReview);
    if (!activity.readBooks.includes(id)) activity.readBooks.push(id);
    localStorage.setItem(storageKey, JSON.stringify(activity));
  };

  const toggleReviewExpand = (idx: number) => {
    setExpandedReviews((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const recommended = (booksData as Book[])
    .filter((b) => b.id !== book?.id)
    .slice(0, 4);

  if (!book) return <p className="p-6 text-gray-600">Book not found.</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-12">
      {/* ==================== Book Info ==================== */}
      <div className="flex flex-col md:flex-row gap-6 bg-white shadow-xl rounded-2xl overflow-hidden">
        <img
          src={book.image}
          alt={book.title}
          className="w-full md:w-64 h-80 object-cover rounded-2xl"
        />
        <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{book.title}</h1>
            <p className="text-gray-600 mt-1">by {book.author}</p>
            <p className="mt-4 text-gray-700 line-clamp-6">{book.description}</p>
          </div>

          <div className="flex items-center justify-between mt-4">
            <p className="text-yellow-600 text-2xl font-bold">${book.price.toFixed(2)}</p>
            {book.rating !== undefined && (
              <div className="flex items-center gap-1 text-yellow-500">
                {Array.from({ length: 5 }, (_, i) =>
                  i < Math.floor(book.rating!) ? (
                    <span key={i}>★</span>
                  ) : (
                    <span key={i} className="text-gray-300">★</span>
                  )
                )}
                <span className="text-gray-600 text-sm ml-2">{book.rating.toFixed(1)}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== Reviews ==================== */}
      {/* ==================== Reviews ==================== */}
<div className="bg-white shadow-xl rounded-2xl p-6">
  <h2 className="text-2xl font-semibold mb-4 text-gray-900">Reviews</h2>

  <div className="flex flex-col md:flex-row gap-3 mb-6">
    {/* Star Rating */}
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <button
          key={i}
          onClick={() => setNewRating(i + 1)}
          className={`text-2xl transition ${
            i < newRating ? "text-yellow-500" : "text-gray-300 hover:text-yellow-400"
          }`}
        >
          ★
        </button>
      ))}
    </div>

    <input
      type="text"
      value={newComment}
      onChange={(e) => setNewComment(e.target.value)}
      placeholder="Write your comment..."
      className="flex-1 border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-600 focus:border-yellow-600 transition"
    />
    <button
      onClick={handleAddReview}
      className="bg-yellow-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-yellow-500 transition"
    >
      Add
    </button>
  </div>

  {/* Scrollable reviews */}
  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
    {reviews.length === 0 ? (
      <p className="text-gray-500">No reviews yet.</p>
    ) : (
      reviews.map((r, idx) => (
        <div
          key={idx}
          className="border border-gray-200 rounded-2xl p-4 hover:shadow-md transition bg-gray-50"
        >
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-gray-800">{r.user}</p>
            <p className="text-xs text-gray-500">{r.date}</p>
          </div>

          {/* Review Rating */}
          <div className="flex items-center text-yellow-500 mb-2 gap-0.5 text-sm">
            {Array.from({ length: 5 }, (_, i) =>
              i < r.rating ? <span key={i}>★</span> : <span key={i} className="text-gray-300">★</span>
            )}
          </div>

          <p className={`text-gray-700 transition-all ${expandedReviews[idx] ? "" : "line-clamp-3"}`}>
            {r.comment}
          </p>
          {r.comment.length > 100 && (
            <button
              onClick={() => toggleReviewExpand(idx)}
              className="text-yellow-600 text-sm mt-1 font-medium hover:underline"
            >
              {expandedReviews[idx] ? "Show Less" : "Read More"}
            </button>
          )}
        </div>
      ))
    )}
  </div>
</div>


      {/* ==================== Recommended ==================== */}
      <div className="bg-white shadow-xl rounded-2xl p-6">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">
          Recommended Books
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {recommended.map((rec) => (
            <div
              key={rec.id}
              onClick={() => window.location.href = `/details/${rec.id}`}
              className="cursor-pointer rounded-2xl overflow-hidden shadow hover:shadow-lg transition bg-white flex flex-col transform hover:-translate-y-1"
            >
              <img
                src={rec.image}
                alt={rec.title}
                className="w-full h-44 object-cover"
              />
              <div className="p-3 space-y-1 flex-1">
                <p className="font-semibold text-gray-900 line-clamp-1">{rec.title}</p>
                <p className="text-gray-500 text-sm line-clamp-1">{rec.author}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-yellow-600 font-medium">${rec.price.toFixed(2)}</p>
                  {rec.rating !== undefined && (
                    <div className="flex text-yellow-500 gap-0.5 text-sm">
                      {Array.from({ length: 5 }, (_, i) =>
                        i < Math.floor(rec.rating!) ? (
                          <span key={i}>★</span>
                        ) : (
                          <span key={i} className="text-gray-300">★</span>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
