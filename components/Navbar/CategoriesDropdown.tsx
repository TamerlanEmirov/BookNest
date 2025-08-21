"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { setCategory } from "@/redux/slices/categorySlice";

const categories = [
  "All",
  "Self-Help",
  "Business",
  "Finance",
  "Psychology",
  "History",
  "Memoir",
];

export default function CategoriesDropdown() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const selected = useSelector((state: RootState) => state.category.selected);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="hover:text-yellow-600 transition"
      >
        {selected || "Categories"}
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg p-3 w-48 z-50">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                dispatch(setCategory(cat === "All" ? "" : cat));
                setOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-md ${
                selected === cat ? "bg-yellow-200 font-semibold" : "hover:bg-yellow-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
