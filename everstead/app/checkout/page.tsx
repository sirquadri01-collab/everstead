
"use client";

import Link from "next/link";
import { useState } from "react";

export default function CheckoutPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  function confirmOrder(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  localStorage.setItem(
    "everstead-checkout",
    JSON.stringify({ fullName, email, phone })
  );

  // Clear the cart after successful enquiry submission
  localStorage.removeItem("everstead-cart");

  // Update the cart counter
  window.dispatchEvent(new Event("cartUpdated"));

  window.location.href = "/payment-success";
}

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-5 py-16">
      <div className="mx-auto max-w-2xl">
        <Link href="/cart" className="text-sm font-semibold text-[#17383a]">
          ← Back to Cart
        </Link>

        <h1 className="mt-8 text-4xl font-bold text-[#17383a]">
          Checkout
        </h1>

        <p className="mt-3 text-gray-600">
          Complete your details so our property team can contact you about
          your selected properties.
        </p>

        <form
          onSubmit={confirmOrder}
          className="mt-8 space-y-6 rounded-lg bg-white p-8 shadow-sm"
        >
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Full Name
            </label>
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded border border-gray-300 p-3 outline-none focus:border-[#17383a]"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email Address
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded border border-gray-300 p-3 outline-none focus:border-[#17383a]"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Phone Number
            </label>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded border border-gray-300 p-3 outline-none focus:border-[#17383a]"
              placeholder="Enter your phone number"
            />
          </div>

          <div className="rounded bg-[#f7f6f2] p-4 text-sm leading-6 text-gray-600">
            This is a demonstration checkout for the EVERSTEAD project.
            No actual payment will be collected. Our team can contact you
            about your property enquiry.
          </div>

          <button
            type="submit"
            className="w-full bg-[#17383a] px-6 py-4 font-semibold text-white transition hover:bg-[#b39a68]"
          >
            Confirm Property Enquiry
          </button>
        </form>
      </div>
    </main>
  );
}
