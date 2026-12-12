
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
    try {
      const savedCart = localStorage.getItem("everstead-cart");
      const items = savedCart ? JSON.parse(savedCart) : [];
      setCartItems(Array.isArray(items) ? items : []);
    } catch {
      setCartItems([]);
    }
    setLoaded(true);
  }, []);

  function removeItem(id: string) {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("everstead-cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  }

  function clearCart() {
    setCartItems([]);
    localStorage.removeItem("everstead-cart");
    window.dispatchEvent(new Event("cartUpdated"));
  }

  const total = cartItems.reduce((sum, item) => {
    const amount = Number(item.price.replace(/[^\d]/g, ""));
    return sum + (Number.isNaN(amount) ? 0 : amount);
  }, 0);

  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#f7f6f2] p-10">
        Loading your cart...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm font-semibold text-[#17383a]">
          ← Back to Home
        </Link>

        <h1 className="mt-8 text-4xl font-bold text-[#17383a]">
          Your Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="mt-10 rounded-lg bg-white p-10 text-center shadow-sm">
            <h2 className="text-2xl font-semibold text-[#17383a]">
              Your cart is empty
            </h2>
            <p className="mt-3 text-gray-600">
              Explore our properties and add one to your cart.
            </p>
            <Link
              href="/"
              className="mt-6 inline-block bg-[#17383a] px-7 py-3 font-semibold text-white"
            >
              Explore Properties
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="space-y-5 md:col-span-2">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-lg bg-white p-6 shadow-sm sm:flex-row"
                >
                  <div>
                    <h2 className="text-xl font-bold text-[#17383a]">
                      {item.name}
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                      {item.location}
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      {item.type}
                    </p>
                    <p className="mt-3 font-bold text-[#17383a]">
                      {item.price}
                    </p>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="self-start text-sm font-semibold text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-lg bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-[#17383a]">
                Order Summary
              </h2>

              <div className="mt-5 flex justify-between text-gray-600">
                <span>Properties selected</span>
                <span>{cartItems.length}</span>
              </div>

              <div className="mt-4 border-t pt-4">
                <p className="font-semibold text-[#17383a]">
                  Combined listed price
                </p>
                <p className="mt-2 text-xl font-bold text-[#17383a]">
                  ₦{total.toLocaleString("en-NG")}
                </p>
                <p className="mt-3 text-xs leading-5 text-gray-500">
                  Reference only. This is not a payment amount. Property
                  prices and rental terms are handled individually.
                </p>
              </div>

              <Link
                href="/checkout"
                className="mt-6 block bg-[#17383a] px-5 py-4 text-center font-semibold text-white transition hover:bg-[#b39a68]"
              >
                Proceed to Checkout
              </Link>

              <button
                onClick={clearCart}
                className="mt-4 w-full border border-red-300 px-5 py-3 text-sm font-semibold text-red-600 hover:bg-red-50"
              >
                Clear Cart
              </button>

              <Link
                href="/"
                className="mt-5 block text-center text-sm font-semibold text-[#17383a] hover:underline"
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
