 "use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  FaHeart,
  FaRegHeart,
  FaStar,
  FaRegStar,
  FaBookOpen,
  FaCheck,
  FaBookReader,
  FaBookmark,
} from "react-icons/fa";
import { CiShoppingCart } from "react-icons/ci";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { toggleFavorite } from "@/redux/slices/favoritesSlice";
import { addToCart } from "@/redux/slices/cartSlice";
import { motion } from "framer-motion";

type Props = {
  id: string;
  name: string;
  author: string;
  price: number;
  image: string;
  description: string;
  rating?: number;
  reviews?: number;
};

type UserActivity = {
  currentlyReading: string[];
  wantToRead: string[];
  finished: string[];
};

const BookCard = ({
  id,
  name,
  author,
  price,
  image,
  description,
  rating = 0,
  reviews = 0,
}: Props) => {
  const router = useRouter();
  const dispatch = useDispatch();
  const isFavorite = useSelector((state: RootState) =>
    state.favorites.items.some((f) => f.id === id)
  );

  const [activity, setActivity] = useState<UserActivity>({
    currentlyReading: [],
    wantToRead: [],
    finished: [],
  });

  // Load userActivity safely
  useEffect(() => {
    try {
      const stored = localStorage.getItem("userActivity");
      if (stored) {
        const parsed = JSON.parse(stored);
        setActivity({
          currentlyReading: parsed.currentlyReading ?? [],
          wantToRead: parsed.wantToRead ?? [],
          finished: parsed.finished ?? [],
        });
      }
    } catch {
      console.warn("Invalid userActivity in localStorage");
    }
  }, []);

 const updateStatus = (status: keyof UserActivity) => {
  const currentList = activity[status] ?? [];
  let newList: string[];

  if (currentList.includes(id)) {
    // Əgər artıq varsa, çıxar
    newList = currentList.filter((bookId) => bookId !== id);
  } else {
    // Əks halda əlavə et
    newList = [...currentList, id];
  }

  const newActivity: UserActivity = { ...activity, [status]: newList };

  setActivity(newActivity);
  localStorage.setItem("userActivity", JSON.stringify(newActivity));
};


  // Safe includes
  const isRead = activity.finished?.includes(id) ?? false;
  const isReading = activity.currentlyReading?.includes(id) ?? false;
  const wantToRead = activity.wantToRead?.includes(id) ?? false;

  const handleFavorite = () => {
    dispatch(toggleFavorite({ id, name, author, price, image, description }));
  };

  const handleAddToCart = () => {
    dispatch(addToCart({ id, name, author, price, image, description }));
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 relative"
    >
      {/* Image */}
      <div className="relative h-60 w-full group overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Price badge */}
        <span className="absolute top-3 left-3 bg-yellow-500 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-md">
          {price.toFixed(2)} ₼
        </span>

        {/* Favorite button */}
        <button
          onClick={handleFavorite}
          className="absolute top-3 right-3 bg-white/80 backdrop-blur-md p-2 rounded-full hover:bg-yellow-400 transition"
          title={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          {isFavorite ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart className="text-gray-700" />
          )}
        </button>
      </div>

      {/* Info */}
      <div className="p-4 space-y-2">
        <h3 className="font-semibold text-lg text-gray-900 line-clamp-1">{name}</h3>
        <p className="text-sm text-gray-500 line-clamp-1">by {author}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 text-yellow-500 text-sm">
          {Array.from({ length: 5 }, (_, i) =>
            i < Math.floor(rating) ? <FaStar key={i} /> : <FaRegStar key={i} />
          )}
          <span className="ml-2 text-gray-600 text-xs">
            {rating.toFixed(1)} ({reviews})
          </span>
        </div>

        {/* Reading Status Buttons */}
        <div className="flex gap-3 mt-2">
          <button
            onClick={() => updateStatus("finished")}
            className={`p-2 rounded-full border ${
              isRead ? "bg-green-100 text-green-600" : "bg-white text-gray-500"
            }`}
            title="Finished"
          >
            {isRead ? <FaCheck /> : <FaBookOpen />}
          </button>

          <button
            onClick={() => updateStatus("currentlyReading")}
            className={`p-2 rounded-full border ${
              isReading ? "bg-blue-100 text-blue-600" : "bg-white text-gray-500"
            }`}
            title="Currently Reading"
          >
            <FaBookReader />
          </button>

          <button
            onClick={() => updateStatus("wantToRead")}
            className={`p-2 rounded-full border ${
              wantToRead ? "bg-yellow-100 text-yellow-600" : "bg-white text-gray-500"
            }`}
            title="Want to Read"
          >
            <FaBookmark />
          </button>
        </div>

        {/* Buttons */}
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() => router.push(`/details/${id}`)}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-sm font-medium transition"
          >
            Details
          </button>

          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-sm font-semibold shadow-md transition"
          >
            <CiShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default BookCard;
