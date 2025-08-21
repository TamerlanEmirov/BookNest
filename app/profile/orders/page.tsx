"use client";

import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { Package, X } from "lucide-react";

export default function OrdersPage() {
  const orders = useSelector((state: RootState) => state.orders.items);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  // yalnız items olan sifarişləri filter edirik
  const filteredOrders = orders.filter((order) => order.items.length > 0);

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <Package className="text-yellow-600" size={32} />
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
          My Orders
        </h2>
      </div>

      {/* Empty state */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border">
          <Package className="mx-auto text-gray-400 mb-4" size={60} />
          <p className="text-gray-500 text-lg font-medium">
            You don’t have any orders yet.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredOrders.map((order, orderIndex) => (
            <div
              key={`order-${order.id}-${orderIndex}`}
              className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden"
            >
              {/* Order Header */}
              <div className="flex justify-between items-center px-6 py-4 bg-gray-50 border-b">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Order #{order.id}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700">
                  Completed
                </span>
              </div>

              {/* Book items */}
              <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 p-6">
                {order.items.map((book, bookIndex) => (
                  <div
                    key={`book-${order.id}-${book.id}-${bookIndex}`}
                    className="flex flex-col items-center bg-gray-50 p-5 rounded-xl shadow-sm hover:shadow-md transition"
                  >
                    <img
                      src={book.image || "/images/default-book.jpg"}
                      alt={book.name}
                      className="w-28 h-40 object-cover rounded-lg mb-3"
                    />
                    <h4 className="font-medium text-gray-900 text-center line-clamp-2">
                      {book.name}
                    </h4>
                    <p className="text-gray-500 text-sm">by {book.author}</p>
                    <p className="font-semibold text-yellow-600 mt-1">
                      {book.price} ₼
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      Qty: {book.quantity}
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="flex justify-between items-center px-6 py-4 border-t bg-gray-50">
                <div>
                  <p className="text-gray-800 font-semibold">
                    Total:{" "}
                    <span className="text-yellow-600">
                      {(
                        order.total ??
                        order.items.reduce(
                          (sum, i) => sum + i.price * i.quantity,
                          0
                        )
                      ).toFixed(2)}{" "}
                      ₼
                    </span>
                  </p>
                  {order.payment && (
                    <p className="text-gray-500 text-sm mt-1">
                      Delivery to: {order.payment.address},{" "}
                      {order.payment.city}, {order.payment.zip}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => setSelectedOrder(order)}
                  className="px-4 py-2 rounded-xl bg-yellow-600 text-white font-medium hover:bg-yellow-700 transition"
                >
                  View Invoice
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSelectedOrder(null)}
          />
          {/* Modal Content */}
          <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden animate-fadeIn">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b">
              <h3 className="text-xl font-semibold text-gray-900">
                Invoice for Order #{selectedOrder.id}
              </h3>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-gray-600 transition"
              >
                <X size={22} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <p className="text-sm text-gray-500">
                Date: {new Date(selectedOrder.createdAt).toLocaleString()}
              </p>

              <div className="divide-y">
                {selectedOrder.items.map((book: any, i: number) => (
                  <div
                    key={`invoice-${selectedOrder.id}-${book.id}-${i}`}
                    className="flex justify-between py-3"
                  >
                    <span className="text-gray-700">
                      {book.name} (x{book.quantity})
                    </span>
                    <span className="text-gray-900 font-medium">
                      {(book.price * book.quantity).toFixed(2)} ₼
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-4 border-t font-semibold text-lg">
                <span>Total</span>
                <span className="text-yellow-600">
                  {(
                    selectedOrder.total ??
                    selectedOrder.items.reduce(
                      (sum: number, i: any) => sum + i.price * i.quantity,
                      0
                    )
                  ).toFixed(2)}{" "}
                  ₼
                </span>
              </div>

              {selectedOrder.payment && (
                <div className="pt-4 text-sm text-gray-600">
                  <p>
                    <span className="font-medium">Delivery Address:</span>{" "}
                    {selectedOrder.payment.address},{" "}
                    {selectedOrder.payment.city}, {selectedOrder.payment.zip}
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end px-6 py-4 border-t bg-gray-50">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
