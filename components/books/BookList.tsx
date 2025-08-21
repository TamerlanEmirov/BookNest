"use client";
import React, { useEffect, useState } from "react";
import BookCard from "./BookCard";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import CategoriesDropdown from "../Navbar/CategoriesDropdown";

type Book = {
  id: string;
  name: string;
  author: string;
  price: number;
  image: string;
  description: string;
  category: string;
  rating?: number; // optional
  reviews?: number; // optional
};

const BookList = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const query = useSelector((state: RootState) => state.search.query.toLowerCase());
  const selectedCategory = useSelector((state: RootState) => state.category.selected);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await fetch("/data/books.json");
        if (!res.ok) throw new Error("Failed to fetch books");
        const data = await res.json();
        setBooks(
          data.map((book: any) => ({
            ...book,
            price: Number(book.price),
            rating: book.rating ?? 0,
            reviews: book.reviews ?? 0,
          }))
        );
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  if (loading) return <p className="text-center py-10">Loading books...</p>;
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>;

  const filteredBooks = books.filter(
    (book) =>
      (book.name.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query)) &&
      (selectedCategory ? book.category === selectedCategory : true)
  );

  return (
    <section className="py-10 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Books Collection</h2>
        <CategoriesDropdown />
      </div>

      {filteredBooks.length === 0 ? (
        <p className="text-center text-gray-500">No books found</p>
      ) : (
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              id={book.id}
              name={book.name}
              author={book.author}
              price={book.price}
              image={book.image}
              description={book.description}
              rating={book.rating}
              reviews={book.reviews}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default BookList;
