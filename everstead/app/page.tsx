
"use client";

import { useEffect, useState } from "react";
import CartCount from "./components/CartCount";
import Link from "next/link";
import AddToCartButton from "./components/AddToCartButton";
import { supabase } from "@/lib/supabase";
import SmartGreeting from "./components/SmartGreeting";
const featuredProperties = [
  {
    id: "royal-residence",
    name: "The Royal Residence",
    location: "Ikoyi, Lagos",
    type: "Luxury Mansion",
    price: "₦450,000,000",
    status: "For Sale",
    beds: "7 Beds",
    baths: "8 Baths",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
  },
  {
    id: "modern-family-duplex",
    name: "Modern Family Duplex",
    location: "Lekki Phase 1, Lagos",
    type: "Luxury Duplex",
    price: "₦185,000,000",
    status: "For Sale",
    beds: "5 Beds",
    baths: "6 Baths",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
  },
  {
    id: "executive-city-apartment",
    name: "Executive City Apartment",
    location: "Victoria Island, Lagos",
    type: "Apartment",
    price: "₦8,000,000 / year",
    status: "For Rent",
    beds: "3 Beds",
    baths: "3 Baths",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000",
  },
  {
    id: "peaceful-garden-home",
    name: "Peaceful Garden Home",
    location: "Gwarinpa, Abuja",
    type: "Bungalow",
    price: "₦95,000,000",
    status: "For Sale",
    beds: "3 Beds",
    baths: "3 Baths",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000",
  },
  {
    id: "premium-residential-plot",
    name: "Premium Residential Plot",
    location: "Epe, Lagos",
    type: "Land & Plot",
    price: "₦25,000,000",
    status: "For Sale",
    beds: "Residential",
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
  { name: "Residential", description: "Homes designed for comfortable living", icon: "⌂" },
  { name: "Commercial", description: "Spaces for businesses and enterprises", icon: "▤" },
  { name: "Land & Plots", description: "Opportunities to own valuable land", icon: "▧" },
  { name: "Apartments", description: "Modern apartments in prime locations", icon: "▥" },
  { name: "Rental Properties", description: "Quality properties available for rent", icon: "⌂" },
  { name: "Lease Properties", description: "Flexible residential and commercial leases", icon: "▣" },
];

const services = [
  {
    number: "01",
    title: "Property Sales",
    description: "Discover quality residential and commercial properties in desirable locations.",
  },
  {
    number: "02",
    title: "Property Rentals & Leasing",
    description: "Find suitable rental and lease opportunities for your personal or business needs.",
  },
  {
    number: "03",
    title: "Property Management",
    description: "Professional support for property owners, tenants and investors.",
  },
  {
    number: "04",
    title: "Land & Plot Sales",
    description: "Explore residential, commercial and investment land opportunities.",
  },
  {
    number: "05",
    title: "Real Estate Investment",
    description: "Explore property opportunities with long-term investment potential.",
  },
  {
    number: "06",
    title: "Property Consultancy",
    description: "Get informed guidance to help make confident property decisions.",
  },
];

type DatabaseProperty = {
  id: string;
  name: string;
  location: string;
  property_type: string;
  price: number;
  price_period: string | null;
  status: string;
  bedrooms: number | null;
  bathrooms: number | null;
  image_urls: string[] | null;
};

export default function Home() {
  const [databaseProperties, setDatabaseProperties] = useState<DatabaseProperty[]>([]);

  useEffect(() => {
    async function loadDatabaseProperties() {
      const { data, error } = await supabase
        .from("properties")
        .select("id, name, location, property_type, price, price_period, status, bedrooms, bathrooms, image_urls")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Could not load EVERSTEAD properties:", error.message);
        return;
      }

      setDatabaseProperties((data || []) as DatabaseProperty[]);
    }

    loadDatabaseProperties();
  }, []);

  const liveProperties = databaseProperties.map((property) => ({
    id: property.id,
    name: property.name,
    location: property.location,
    type: property.property_type,
    price: `₦${Number(property.price).toLocaleString("en-NG")}${property.price_period === "Yearly" ? " / year" : property.price_period === "Monthly" ? " / month" : ""}`,
    status: property.status,
    beds: property.bedrooms ? `${property.bedrooms} Beds` : property.property_type,
    baths: property.bathrooms ? `${property.bathrooms} Baths` : "Details available",
    image: property.image_urls?.[0] || "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
  }));

  const properties = [...liveProperties, ...featuredProperties];

  return (
    <main className="min-h-screen bg-white text-[#172c32]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <Link href="/" className="flex flex-col">
            <span className="text-2xl font-bold tracking-[0.16em] text-[#17383a]">
              EVERSTEAD
            </span>
            <span className="text-[9px] tracking-[0.32em] text-[#a68b55]">
              PROPERTY & REAL ESTATE
            </span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <Link href="/" className="text-[#a68b55]">Home</Link>
            <Link href="#properties" className="hover:text-[#a68b55]">Properties</Link>
            <CartCount />
            <Link href="#services" className="hover:text-[#a68b55]">Services</Link>
            <Link href="#about" className="hover:text-[#a68b55]">About Us</Link>
            <Link href="#insights" className="hover:text-[#a68b55]">Insights</Link>
            <Link href="#contact" className="hover:text-[#a68b55]">Contact</Link>
          </nav>

          <Link
            href="#properties"
            className="hidden bg-[#17383a] px-6 py-3 text-xs font-semibold tracking-wide text-white transition hover:bg-[#a68b55] sm:block"
          >
            EXPLORE PROPERTIES
          </Link>
        </div>
      </header>
      <SmartGreeting />
      {/* PREMIUM EVERSTEAD SCROLLING BANNER */}
      <div
        className="everstead-marquee border-b border-[#a68b55]/30 bg-[#17383a] py-4"
        aria-label="EVERSTEAD property services"
      >
        <div className="everstead-marquee-track">
          <div className="everstead-marquee-item everstead-editorial text-lg font-medium tracking-[0.12em] text-[#f5f0e6] sm:text-xl">
            <span>RESIDENTIAL & COMMERCIAL PROPERTY</span>
            <span className="text-[#d5bd8c]">✦</span>
            <span>PROPERTY ACQUISITION</span>
            <span className="text-[#d5bd8c]">✦</span>
            <span>ASSET MANAGEMENT</span>
            <span className="text-[#d5bd8c]">✦</span>
            <span>REAL ESTATE DEVELOPMENT</span>
            <span className="text-[#d5bd8c]">✦</span>
            <span>INVESTMENT ADVISORY</span>
            <span className="text-[#d5bd8c]">✦</span>
          </div>

          <div
            className="everstead-marquee-item everstead-editorial text-lg font-medium tracking-[0.12em] text-[#f5f0e6] sm:text-xl"
            aria-hidden="true"
          >
            <span>RESIDENTIAL & COMMERCIAL PROPERTY</span>
            <span className="text-[#d5bd8c]">✦</span>
            <span>PROPERTY ACQUISITION</span>
            <span className="text-[#d5bd8c]">✦</span>
            <span>ASSET MANAGEMENT</span>
            <span className="text-[#d5bd8c]">✦</span>
            <span>REAL ESTATE DEVELOPMENT</span>
            <span className="text-[#d5bd8c]">✦</span>
            <span>INVESTMENT ADVISORY</span>
            <span className="text-[#d5bd8c]">✦</span>
          </div>
        </div>
      </div>

      {/* HERO */}
      <section
        className="relative flex min-h-[610px] items-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(12,29,32,0.88), rgba(12,29,32,0.38)), url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=2000')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-6 text-xs font-semibold tracking-[0.35em] text-[#d5bd8c]">
              YOUR PROPERTY. YOUR FUTURE.
            </p>

            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
              Find a Place
              <br />
              to Call <span className="text-[#d5bd8c]">Your Own.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-200">
              Discover exceptional properties, explore investment
              opportunities and experience a better approach to real estate
              with EVERSTEAD.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="#properties"
                className="bg-[#b39a68] px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#17383a]"
              >
                EXPLORE PROPERTIES →
              </Link>
              <Link
                href="#contact"
                className="border border-white px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#17383a]"
              >
                CONTACT US
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-[#f7f6f2] px-6 py-12">
        <div className="mx-auto grid max-w-7xl gap-8 text-center sm:grid-cols-3">
          <div>
            <p className="text-2xl font-semibold text-[#17383a]">Sales</p>
            <p className="mt-2 text-sm text-gray-500">Find your next property</p>
          </div>
          <div className="border-gray-200 sm:border-x">
            <p className="text-2xl font-semibold text-[#17383a]">Rent & Lease</p>
            <p className="mt-2 text-sm text-gray-500">Spaces that suit your needs</p>
          </div>
          <div>
            <p className="text-2xl font-semibold text-[#17383a]">Investment</p>
            <p className="mt-2 text-sm text-gray-500">Explore property opportunities</p>
          </div>
        </div>
      </section>

      {/* PROPERTY CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-[#a68b55]">
            EXPLORE OUR COLLECTION
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-[#17383a] sm:text-4xl">
            Find Your Property Type
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500">
            From beautiful homes to commercial spaces and investment land,
            discover opportunities across different property categories.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.name}
              href="#properties"
              className="group border border-gray-200 bg-white p-8 transition hover:border-[#b39a68] hover:shadow-lg"
            >
              <span className="text-3xl text-[#b39a68]">{category.icon}</span>
              <h3 className="mt-5 text-lg font-semibold text-[#17383a]">
                {category.name}
              </h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                {category.description}
              </p>
              <p className="mt-5 text-xs font-semibold tracking-wider text-[#a68b55]">
                EXPLORE CATEGORY →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section id="properties" className="bg-[#f7f6f2] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.3em] text-[#a68b55]">
                SELECTED OPPORTUNITIES
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-[#17383a] sm:text-4xl">
                Featured Properties
              </h2>
              <p className="mt-3 text-sm text-gray-500">
                Explore some of our selected property opportunities.
              </p>
            </div>
            <Link
              href="#contact"
              className="border-b border-[#a68b55] pb-2 text-sm font-semibold text-[#17383a]"
            >
              MAKE AN ENQUIRY →
            </Link>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <article
                key={property.id}
                className="group overflow-hidden bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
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
                  <p className="text-xs font-medium uppercase tracking-wider text-[#a68b55]">
                    {property.type}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[#17383a]">
                    {property.name}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    {property.location}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-4 border-y border-gray-100 py-4 text-xs text-gray-500">
                    <span>{property.beds}</span>
                    <span>{property.baths}</span>
                  </div>

                  <div className="mt-5 flex flex-col gap-4">
                    <p className="text-lg font-bold text-[#17383a]">
                      {property.price}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={`/properties/${property.id}`}
                        className="bg-[#17383a] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#b39a68]"
                      >
                        VIEW DETAILS
                      </Link>

                      <AddToCartButton
                        property={{
                          id: property.id,
                          name: property.name,
                          location: property.location,
                          type: property.type,
                          price: property.price,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center lg:px-8"
      >
        <div
          className="min-h-[420px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200')",
          }}
        />

        <div>
          <p className="text-xs font-semibold tracking-[0.3em] text-[#a68b55]">
            ABOUT EVERSTEAD
          </p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight text-[#17383a] sm:text-4xl">
            Building Confidence Through Better Property Solutions.
          </h2>
          <p className="mt-6 text-sm leading-8 text-gray-500">
            EVERSTEAD is a real estate and property solutions brand committed
            to connecting people with property opportunities. We bring
            together property sales, rentals, leasing, management, development
            and investment services under one professional platform.
          </p>
          <p className="mt-4 text-sm leading-8 text-gray-500">
            Our goal is to make property discovery and real estate decisions
            more accessible, informed and convenient.
          </p>
          <Link
            href="#contact"
            className="mt-8 inline-block bg-[#17383a] px-8 py-4 text-xs font-semibold text-white transition hover:bg-[#b39a68]"
          >
            GET TO KNOW US →
          </Link>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#17383a] px-6 py-24 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="text-xs font-semibold tracking-[0.3em] text-[#d5bd8c]">
              WHAT WE OFFER
            </p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
              Our Professional Services
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-300">
              Comprehensive real estate services to support your property
              journey.
            </p>
          </div>

          <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div key={service.number} className="border-t border-white/20 pt-6">
                <p className="text-sm font-semibold text-[#d5bd8c]">
                  {service.number}
                </p>
                <h3 className="mt-4 text-xl font-semibold">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-300">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSIGHTS & ARTICLES */}
      <section id="insights" className="bg-white px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold tracking-[0.3em] text-[#a68b55]">
              KNOWLEDGE & GUIDANCE
            </p>
            <h2 className="mt-4 font-serif text-3xl text-[#17383a] sm:text-4xl">
              Insights & Articles
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500">
              Discover useful information to help you make informed property decisions.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <article className="border border-gray-200 p-7 transition hover:shadow-lg">
              <p className="text-xs font-semibold tracking-widest text-[#a68b55]">
                BUYING PROPERTY
              </p>
              <h3 className="mt-4 text-xl font-semibold text-[#17383a]">
                5 Things to Check Before Buying Land in Nigeria
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-500">
                Check land ownership, title documents, survey plans, location
                and planning approvals before making a purchase.
              </p>
            </article>

            <article className="border border-gray-200 p-7 transition hover:shadow-lg">
              <p className="text-xs font-semibold tracking-widest text-[#a68b55]">
                REAL ESTATE INVESTMENT
              </p>
              <h3 className="mt-4 text-xl font-semibold text-[#17383a]">
                Understanding Property Investment
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-500">
                Learn about rental income, property location, maintenance
                costs and factors that influence long-term property value.
              </p>
            </article>

            <article className="border border-gray-200 p-7 transition hover:shadow-lg">
              <p className="text-xs font-semibold tracking-widest text-[#a68b55]">
                RENTING & LEASING
              </p>
              <h3 className="mt-4 text-xl font-semibold text-[#17383a]">
                What to Know Before Renting a Home
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-500">
                Understand your tenancy agreement, payment terms, property
                condition and responsibilities before signing.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#f7f6f2] px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold tracking-[0.3em] text-[#a68b55]">
            LET'S GET STARTED
          </p>
          <h2 className="mt-5 text-3xl font-semibold text-[#17383a] sm:text-5xl">
            Your Next Property Journey Starts Here.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500">
            Looking to buy, rent, lease or invest? Connect with EVERSTEAD
            and let us help you explore your options.
          </p>
          <a
            href="mailto:sirquadri01@gmail.com"
            className="mt-9 inline-block bg-[#17383a] px-9 py-4 text-sm font-semibold text-white transition hover:bg-[#b39a68]"
          >
            CONTACT EVERSTEAD →
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#10292c] px-6 py-12 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-2xl font-bold tracking-[0.16em]">
              EVERSTEAD
            </h2>
            <p className="mt-2 text-[9px] tracking-[0.3em] text-[#d5bd8c]">
              PROPERTY & REAL ESTATE
            </p>
            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-300">
              Property solutions built around your aspirations and future.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Quick Links</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-300">
              <Link href="/">Home</Link>
              <Link href="#properties">Properties</Link>
              <Link href="#about">About Us</Link>
              <Link href="#services">Our Services</Link>
              <Link href="#insights">Insights & Articles</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Property Services</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-300">
              <span>Property Sales</span>
              <span>Rentals & Leasing</span>
              <span>Property Management</span>
              <span>Real Estate Investment</span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Contact</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-300">
              <a href="mailto:sirquadri01@gmail.com">sirquadri01@gmail.com</a>
              <span>Nigeria</span>
              <Link href="#contact">Send an Enquiry</Link>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/15 pt-7 text-center text-xs text-gray-400">
          © 2026 EVERSTEAD. All Rights Reserved.
        </div>
      </footer>
    </main>
  );
}
