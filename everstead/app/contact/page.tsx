"use client";

import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [property, setProperty] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const enquiry = {
      name,
      email,
      phone,
      property,
      message,
      date: new Date().toLocaleString(),
    };

    const savedEnquiries = JSON.parse(
      localStorage.getItem("everstead-enquiries") || "[]"
    );

    savedEnquiries.push(enquiry);

    localStorage.setItem(
      "everstead-enquiries",
      JSON.stringify(savedEnquiries)
    );

    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-5 py-16">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm font-semibold text-[#17383a]">
          ← Back to Home
        </Link>

        <div className="mt-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#a68b55]">
            EVERSTEAD REAL ESTATE
          </p>

          <h1 className="mt-4 text-4xl font-bold text-[#17383a]">
            Contact & Property Enquiry
          </h1>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Interested in one of our properties? Send us your enquiry.
            Our team will be happy to assist you.
          </p>
        </div>

        {submitted ? (
          <div className="mx-auto mt-12 max-w-xl rounded-lg bg-white p-10 text-center shadow-sm">
            <div className="text-5xl text-green-600">✓</div>

            <h2 className="mt-5 text-2xl font-bold text-[#17383a]">
              Enquiry Submitted!
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Thank you for contacting EVERSTEAD. Your enquiry has been
              saved successfully.
            </p>

            <p className="mt-3 text-sm text-gray-500">
              This is a website demonstration. Your enquiry is stored
              in this browser and has not yet been sent to our team.
            </p>

            <Link
              href="/"
              className="mt-7 inline-block bg-[#17383a] px-8 py-4 font-semibold text-white"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-2xl rounded-lg bg-white p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded border border-gray-300 p-3 outline-none focus:border-[#17383a]"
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
                  placeholder="Enter your email"
                  className="w-full rounded border border-gray-300 p-3 outline-none focus:border-[#17383a]"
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
                  placeholder="Enter your phone number"
                  className="w-full rounded border border-gray-300 p-3 outline-none focus:border-[#17383a]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Property of Interest
                </label>
                <input
                  required
                  value={property}
                  onChange={(e) => setProperty(e.target.value)}
                  placeholder="Enter the property name"
                  className="w-full rounded border border-gray-300 p-3 outline-none focus:border-[#17383a]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Your Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help you..."
                  className="w-full rounded border border-gray-300 p-3 outline-none focus:border-[#17383a]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#17383a] px-6 py-4 font-semibold text-white transition hover:bg-[#b39a68]"
              >
                Submit Property Enquiry
              </button>
            </form>
          </div>
        )}

        <div className="mt-10 text-center text-sm text-gray-600">
          Email: sirquadri01@gmail.com
        </div>
      </div>
    </main>
  );
            }
