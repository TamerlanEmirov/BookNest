"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from "@/redux/slices/cartSlice";
import { addOrder } from "@/redux/slices/ordersSlice";
import { Trash2, ShoppingCart, Minus, Plus, Loader2, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  // Saxta ödəniş formu
  const [cardNumber, setCardNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const delivery = subtotal > 100 ? 0 : 5;
  const total = subtotal + delivery;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center bg-gray-50 p-6">
        <ShoppingCart size={60} className="text-gray-400 mb-4" />
        <h2 className="text-3xl font-bold text-gray-800">Your Cart is Empty</h2>
        <p className="text-gray-500 mt-2 text-lg">
          Add some products to start shopping!
        </p>
        <Link href="/" className="mt-6">
          <button className="px-8 py-3 bg-yellow-600 text-white rounded-xl shadow-md hover:bg-yellow-700 transition text-lg font-semibold">
            Continue Shopping
          </button>
        </Link>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!cardNumber || !fullName || !expiry || !cvv || !address || !city || !zip) {
      setError("⚠️ Please fill in all required fields.");
      return;
    }

    setError("");
    setIsProcessing(true);

    setTimeout(() => {
      const orderItems = cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        author: item.author || "Unknown",
        price: item.price,
        image: item.image || "/images/default-book.jpg",
        description: item.description || "",
        quantity: item.quantity,
      }));

      const order = {
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        items: orderItems,
        total,
        payment: {
          cardNumber,
          fullName,
          address,
          city,
          zip,
        },
      };

      dispatch(addOrder(order));
      dispatch(clearCart());

      setIsProcessing(false);
      setIsSuccess(true);

      setTimeout(() => {
        router.push("/orders");
      }, 2000);
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto mt-20 p-6">
      <div className="flex items-center gap-3 mb-10">
        <ShoppingCart size={30} className="text-yellow-600" />
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 rounded-2xl bg-white shadow-md hover:shadow-lg transition duration-300"
              >
                <img
                  src={item.image || "/images/default-book.jpg"}
                  alt={item.name}
                  className="w-full sm:w-32 h-44 object-cover rounded-xl border"
                />
                <div className="flex-1 w-full">
                  <h3 className="font-semibold text-xl text-gray-900">{item.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">by {item.author || "Unknown"}</p>
                  <p className="font-semibold text-yellow-600 text-lg mt-2">{item.price} ₼</p>
                  <div className="flex items-center gap-3 mt-4">
                    <button
                      onClick={() => dispatch(decreaseQty(item.id))}
                      className="p-2 bg-gray-100 border rounded-lg hover:bg-gray-200 transition"
                    >
                      <Minus size={18} />
                    </button>
                    <motion.span
                      key={item.id}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="px-5 py-1.5 bg-gray-50 rounded-lg font-medium shadow-inner"
                    >
                      {item.quantity}
                    </motion.span>
                    <button
                      onClick={() => dispatch(increaseQty(item.id))}
                      className="p-2 bg-gray-100 border rounded-lg hover:bg-gray-200 transition"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="mt-4 sm:mt-0 text-red-500 hover:text-red-700 transition"
                  title="Remove item"
                >
                  <Trash2 size={26} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary & Checkout */}
        <div className="bg-white rounded-2xl shadow-md p-6 h-fit sticky top-24 space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Order Summary</h2>

          {error && <p className="text-red-500 font-medium">{error}</p>}
          <input
            type="text"
            placeholder="Card Number"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-yellow-500"
          />
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-yellow-500"
          />
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Expiry MM/YY"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              className="flex-1 p-3 border rounded-lg focus:outline-yellow-500"
            />
            <input
              type="text"
              placeholder="CVV"
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              className="flex-1 p-3 border rounded-lg focus:outline-yellow-500"
            />
          </div>
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full p-3 border rounded-lg focus:outline-yellow-500"
          />
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="flex-1 p-3 border rounded-lg focus:outline-yellow-500"
            />
            <input
              type="text"
              placeholder="ZIP"
              value={zip}
              onChange={(e) => setZip(e.target.value)}
              className="flex-1 p-3 border rounded-lg focus:outline-yellow-500"
            />
          </div>

          <div className="space-y-2 text-gray-700">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{subtotal.toFixed(2)} ₼</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span>{delivery === 0 ? "Free" : `${delivery} ₼`}</span>
            </div>
            <hr />
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span className="text-yellow-600">{total.toFixed(2)} ₼</span>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            disabled={isProcessing || isSuccess}
            className={`mt-4 w-full py-3 rounded-xl font-semibold text-lg transition shadow-lg flex items-center justify-center gap-2
              ${isSuccess
                ? "bg-green-600 text-white"
                : "bg-gradient-to-r from-yellow-500 to-yellow-700 text-white hover:opacity-90"
              }`}
          >
            {isProcessing && <Loader2 className="animate-spin" size={20} />}
            {isSuccess && <CheckCircle size={20} />}
            {isProcessing ? "Processing..." : isSuccess ? "Order Confirmed" : "Confirm Order"}
          </button>

          <button
            onClick={() => dispatch(clearCart())}
            className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold text-lg transition shadow-md"
          >
            Clear Cart
          </button>

          <Link href="/" className="block mt-4">
            <button className="w-full border border-gray-300 hover:bg-gray-50 py-3 rounded-xl font-medium text-gray-700 transition">
              ← Continue Shopping
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
