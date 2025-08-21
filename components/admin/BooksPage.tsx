"use client";

import React, { useState } from "react";

interface Book {
  id: string;
  name: string;
  author: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  description: string;
  reviews: any[];
}

interface BooksPageProps {
  books: Book[];
  setBooks: React.Dispatch<React.SetStateAction<Book[]>>;
}

export default function BooksPage({ books, setBooks }: BooksPageProps) {
  const [formData, setFormData] = useState<Book>({
    id: "",
    name: "",
    author: "",
    price: 0,
    category: "",
    image: "",
    rating: 0,
    description: "",
    reviews: [],
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "price" || name === "rating" ? Number(value) : value,
    }));
  };

  const handleAddBook = () => {
    if (!formData.name || !formData.author) return;
    setBooks([...books, { ...formData, id: (books.length + 1).toString() }]);
    resetForm();
  };

  const handleDeleteBook = (id: string) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  const handleEditBook = (book: Book) => {
    setFormData(book);
    setIsEditing(true);
  };

  const handleUpdateBook = () => {
    setBooks(
      books.map((b) => (b.id === formData.id ? { ...formData } : b))
    );
    resetForm();
    setIsEditing(false);
  };

  const resetForm = () => {
    setFormData({
      id: "",
      name: "",
      author: "",
      price: 0,
      category: "",
      image: "",
      rating: 0,
      description: "",
      reviews: [],
    });
    setIsEditing(false);
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-semibold mb-6">Books</h2>

      {/* Add / Edit Book Form */}
      <div className="mb-6 p-4 border border-gray-200 dark:border-neutral-700 rounded-lg bg-gray-100 dark:bg-neutral-800">
        <h3 className="font-medium mb-3">
          {isEditing ? "Edit Book" : "Add New Book"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="p-2 rounded border"
          />
          <input
            type="text"
            name="author"
            placeholder="Author"
            value={formData.author}
            onChange={handleChange}
            className="p-2 rounded border"
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="p-2 rounded border"
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="p-2 rounded border"
          />
          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            className="p-2 rounded border col-span-2"
          />
          <input
            type="number"
            name="rating"
            placeholder="Rating"
            value={formData.rating}
            onChange={handleChange}
            className="p-2 rounded border"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="p-2 rounded border col-span-2"
          />
        </div>
        <div className="mt-3 flex gap-3">
          {isEditing ? (
            <>
              <button
                onClick={handleUpdateBook}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Update Book
              </button>
              <button
                onClick={resetForm}
                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={handleAddBook}
              className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700"
            >
              Add Book
            </button>
          )}
        </div>
      </div>

      {/* Books List */}
      <div className="overflow-x-auto w-full rounded-lg border border-gray-200 dark:border-neutral-700">
        <table className="w-full table-auto">
          <thead className="bg-gray-200 dark:bg-neutral-800">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Author</th>
              <th className="p-3 text-left">Category</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Rating</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr
                key={book.id}
                className="border-t border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-800 transition"
              >
                <td className="p-3">{book.id}</td>
                <td className="p-3">{book.name}</td>
                <td className="p-3">{book.author}</td>
                <td className="p-3">{book.category}</td>
                <td className="p-3">${book.price}</td>
                <td className="p-3">{book.rating}</td>
                <td className="p-3 flex gap-2">
                  <button
                    onClick={() => handleEditBook(book)}
                    className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteBook(book.id)}
                    className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
