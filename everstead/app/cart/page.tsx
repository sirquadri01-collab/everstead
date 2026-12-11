
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type CartItem = {
  id: string;
  name: string;
  location: string;
  type: string;
  price: string;
};

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("everstead-cart");

    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch {
        setCartItems([]);
      }
    }

    setLoaded(true);
  }, []);

  function removeItem(id: string) {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("everstead-cart", JSON.stringify(updatedCart));
  }

  function clearCart() {
    setCartItems([]);
    localStorage.removeItem("everstead-cart");
  }

  const total = cartItems.reduce((sum, item) => {
    const amount = Number(item.price.replace(/[^\d]/g, ""));
    return sum + (Number.isNaN(amount) ? 0 : amount);
  }, 0);

  if (!loaded) {
    return <main className="p-10 text-center">Loading your cart...</main>;
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-black">
          ← Back to Home
        </Link>

        <h1 className="mt-6 text-4xl font-bold text-gray-900">
          Your Cart
        </h1>

        <p className="mt-2 text-gray-600">
          Review the properties you have selected.
        </p>

        {cartItems.length === 0 ? (
          <div className="mt-10 rounded-xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-2xl font-semibold text-gray-800">
              Your cart is empty
            </h2>
            <p className="mt-3 text-gray-600">
              You have not added any properties yet.
            </p>
            <Link
              href="/"
              className="mt-6 inline-block rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white hover:bg-gray-700"
            >
              Explore Properties
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="space-y-4 md:col-span-2">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row">
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">
                        {item.name}
                      </h2>
                      <p className="mt-2 text-sm text-gray-600">
                        {item.location}
                      </p>
                      <p className="mt-1 text-sm text-gray-600">
                        {item.type}
                      </p>
                      <p className="mt-3 font-semibold text-gray-900">
                        {item.price}
                      </p>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="h-fit rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-900">
                Order Summary
              </h2>

              <div className="mt-5 flex justify-between text-gray-600">
                <span>Properties</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="mt-4 border-t pt-4">
                <p className="text-sm text-gray-600">Combined listed price</p>
                <p className="mt-2 text-xl font-bold text-gray-900">
                  ₦{total.toLocaleString("en-NG")}
                </p>
                <p className="mt-2 text-xs text-gray-500">
                  This is a summary of listed prices, not a payment amount due.
                </p>
              </div>

              <button
                onClick={clearCart}
                className="mt-6 w-full rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
              >
                Clear Cart
              </button>

              <Link
                href="/"
                className="mt-3 block w-full rounded-lg bg-gray-900 px-5 py-3 text-center font-semibold text-white hover:bg-gray-700"
              >
                Continue Browsing
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
