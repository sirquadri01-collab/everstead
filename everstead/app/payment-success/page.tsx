
"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function PaymentSuccessPage() {
  useEffect(() => {
    localStorage.removeItem("everstead-cart");
    window.dispatchEvent(new Event("cartUpdated"));
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f6f2] px-5 py-16">
      <div className="w-full max-w-xl rounded-lg bg-white p-10 text-center shadow-sm">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-700">
          ✓
        </div>

        <h1 className="mt-7 text-3xl font-bold text-[#17383a]">
          Enquiry Confirmed!
        </h1>

        <p className="mt-4 leading-7 text-gray-600">
          Thank you for choosing EVERSTEAD. Your property enquiry has been
          recorded successfully.
        </p>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          Our team will use the contact details you provided to follow up
          with you.
        </p>

        <div className="mt-8 rounded bg-[#f7f6f2] p-4 text-sm text-gray-600">
          This is a project demonstration. No actual payment has been made.
        </div>

        <Link
          href="/"
          className="mt-8 inline-block bg-[#17383a] px-8 py-4 font-semibold text-white transition hover:bg-[#b39a68]"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
