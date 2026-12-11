
"use client";

import Link from "next/link";
import { useState } from "react";

const properties = [
  {
    id: "royal-residence",
    name: "The Royal Residence",
    location: "Ikoyi, Lagos",
    type: "Mansions",
    price: "₦450,000,000",
    status: "For Sale",
    beds: "7 Bedrooms",
    baths: "8 Bathrooms",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
  },
  {
    id: "modern-family-duplex",
    name: "Modern Family Duplex",
    location: "Lekki Phase 1, Lagos",
    type: "Duplexes",
    price: "₦185,000,000",
    status: "For Sale",
    beds: "5 Bedrooms",
    baths: "6 Bathrooms",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
  },
  {
    id: "executive-city-apartment",
    name: "Executive City Apartment",
    location: "Victoria Island, Lagos",
    type: "Apartments",
    price: "₦8,000,000 / year",
    status: "For Rent",
    beds: "3 Bedrooms",
    baths: "3 Bathrooms",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
  },
  {
    id: "peaceful-garden-home",
    name: "Peaceful Garden Home",
    location: "Gwarinpa, Abuja",
    type: "Bungalows",
    price: "₦95,000,000",
    status: "For Sale",
    beds: "3 Bedrooms",
    baths: "3 Bathrooms",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000",
  },
  {
    id: "premium-residential-plot",
    name: "Premium Residential Plot",
    location: "Epe, Lagos",
    type: "Land & Plots",
    price: "₦25,000,000",
    status: "For Sale",
    beds: "Residential Land",
    baths: "Serviced",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1000",
  },
  {
    id: "prime-commercial-space",
    name: "Prime Commercial Space",
    location: "Central Business District, Abuja",
    type: "Commercial",
    price: "₦180,000,000",
    status: "For Sale",
    beds: "Office Space",
    baths: "Multiple Units",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000",
  },
];

const categories = [
  "All Properties",
  "Mansions",
  "Duplexes",
  "Apartments",
  "Bungalows",
  "Land & Plots",
  "Commercial",
];

export default function PropertiesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Properties");
  const [search, setSearch] = useState("");

  const filteredProperties = properties.filter((property) => {
    const matchesCategory =
      selectedCategory === "All Properties" ||
      property.type === selectedCategory;

    const matchesSearch =
      property.name.toLowerCase().includes(search.toLowerCase()) ||
      property.location.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-white text-[#172c32]">
      <header className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex flex-col">
            <span className="text-2xl font-bold tracking-[0.16em] text-[#17383a]">
              EVERSTEAD
            </span>
            <span className="text-[9px] tracking-[0.32em] text-[#a68b55]">
              PROPERTY & REAL ESTATE
            </span>
          </Link>

          <Link
            href="/"
            className="text-sm font-medium text-[#17383a] hover:text-[#a68b55]"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      <section className="bg-[#17383a] px-6 py-20 text-center text-white">
        <p className="text-xs font-semibold tracking-[0.3em] text-[#d5bd8c]">
          DISCOVER YOUR NEXT PROPERTY
        </p>

        <h1 className="mt-5 font-serif text-4xl sm:text-5xl">
          Explore Our Properties
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-200">
          Discover exceptional homes, commercial spaces and land
          opportunities with EVERSTEAD.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mb-10">
          <label className="mb-3 block text-sm font-semibold">
            Search properties
          </label>

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by property name or location..."
            className="w-full border border-gray-200 px-5 py-4 text-sm outline-none focus:border-[#a68b55]"
          />
        </div>

        <div className="mb-12">
          <p className="mb-5 text-sm font-semibold">Property Categories</p>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`border px-5 py-3 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? "border-[#17383a] bg-[#17383a] text-white"
                    : "border-gray-200 text-[#17383a] hover:border-[#a68b55]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-serif text-2xl text-[#17383a]">
            Available Properties
          </h2>

          <p className="text-sm text-gray-500">
            {filteredProperties.length} properties
          </p>
        </div>

        {filteredProperties.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property) => (
              <article
                key={property.id}
                className="overflow-hidden border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className="relative h-64 bg-cover bg-center"
                  style={{ backgroundImage: `url('${property.image}')` }}
                >
                  <span className="absolute left-4 top-4 bg-[#17383a] px-4 py-2 text-xs font-semibold text-white">
                    {property.status}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#a68b55]">
                    {property.type}
                  </p>

                  <h3 className="mt-3 font-serif text-xl text-[#17383a]">
                    {property.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    {property.location}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-4 border-y border-gray-100 py-4 text-xs text-gray-500">
                    <span>{property.beds}</span>
                    <span>{property.baths}</span>
                  </div>

                  <div className="mt-5">
                    <p className="text-lg font-bold text-[#17383a]">
                      {property.price}
                    </p>

                    <Link
                      href={`/properties/${property.id}`}
                      className="mt-5 block w-full bg-[#17383a] px-5 py-4 text-center text-xs font-semibold tracking-wider text-white transition hover:bg-[#a68b55]"
                    >
                      VIEW PROPERTY
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h3 className="font-serif text-2xl text-[#17383a]">
              No properties found
            </h3>

            <p className="mt-3 text-sm text-gray-500">
              Try another search or select a different category.
            </p>
          </div>
        )}
      </section>

      <footer className="bg-[#10292c] px-6 py-8 text-center text-sm text-gray-300">
        © 2026 EVERSTEAD. All Rights Reserved.
      </footer>
    </main>
  );
}
