"use client";

import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { Package, Trash2, Eye, X } from "lucide-react";
import { removeOrder } from "@/redux/slices/ordersSlice";

export default function OrdersPage() {
  const orders = useSelector((state: RootState) => state.orders.items);
  const dispatch = useDispatch();
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this order?")) {
      dispatch(removeOrder(id));
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-semibold mb-6">Orders</h2>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border">
          <Package className="mx-auto text-gray-400 mb-4" size={60} />
          <p className="text-gray-500 text-lg font-medium">No orders found.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-neutral-700">
          <table className="w-full table-auto">
            <thead className="bg-gray-200 dark:bg-neutral-800">
              <tr>
                <th className="p-3 text-left">Order ID</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Items</th>
                <th className="p-3 text-left">Total</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const total =
                  order.total ??
                  order.items.reduce(
                    (sum, item) => sum + item.price * item.quantity,
                    0
                  );

                return (
                  <tr
                    key={order.id}
                    className="border-t border-gray-200 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-800 transition"
                  >
                    <td className="p-3 font-medium">#{order.id}</td>
                    <td className="p-3 text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleString()}
                    </td>
                    <td className="p-3">
                      {order.items.length} item
                      {order.items.length > 1 && "s"}
                    </td>
                    <td className="p-3 font-semibold text-yellow-600">
                      {total.toFixed(2)} ₼
                    </td>
                    <td className="p-3">
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                        Completed
                      </span>
                    </td>
                    <td className="p-3 flex gap-2">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="px-2 py-1 flex items-center gap-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                      >
                        <Eye size={14} />
                        View
                      </button>
                      <button
                        onClick={() => handleDelete(order.id)}
                        className="px-2 py-1 flex items-center gap-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl overflow-hidden">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b">
              <h3 className="text-xl font-semibold text-gray-900">
                Order #{selectedOrder.id} Details
              </h3>
              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-400 hover:text-gray-600 transition"
              >
                <X size={22} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <p className="text-sm text-gray-500">
                Date: {new Date(selectedOrder.createdAt).toLocaleString()}
              </p>
              <div className="divide-y">
                {selectedOrder.items.map((item: any, i: number) => (
                  <div
                    key={`modal-${selectedOrder.id}-${item.id}-${i}`}
                    className="flex justify-between py-3"
                  >
                    <span className="text-gray-700">
                      {item.name} x{item.quantity}
                    </span>
                    <span className="text-gray-900 font-medium">
                      {(item.price * item.quantity).toFixed(2)} ₼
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
