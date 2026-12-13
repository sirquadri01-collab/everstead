import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

type PropertyDetails = {
  id: string;
  name: string;
  location: string;
  type: string;
  price: string;
  status: string;
  bedrooms: string;
  bathrooms: string;
  image: string;
  images: string[];
  videoUrl?: string | null;
  description: string;
  features: string[];
};

const featuredProperties: PropertyDetails[] = [
  {
    id: "royal-residence",
    name: "The Royal Residence",
    location: "Ikoyi, Lagos, Nigeria",
    type: "Luxury Mansion",
    price: "₦450,000,000",
    status: "For Sale",
    bedrooms: "7",
    bathrooms: "8",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600",
    images: [],
    description:
      "Experience refined living in this exceptional luxury residence in Ikoyi, Lagos. Designed with generous living spaces and an elegant architectural style.",
    features: [
      "7 Bedrooms",
      "8 Bathrooms",
      "Spacious Living Areas",
      "Premium Location",
      "Modern Architecture",
    ],
  },
  {
    id: "modern-family-duplex",
    name: "Modern Family Duplex",
    location: "Lekki Phase 1, Lagos, Nigeria",
    type: "Luxury Duplex",
    price: "₦185,000,000",
    status: "For Sale",
    bedrooms: "5",
    bathrooms: "6",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600",
    images: [],
    description:
      "A modern family home offering comfortable spaces, contemporary design and convenient access to the surrounding neighbourhood.",
    features: [
      "5 Bedrooms",
      "6 Bathrooms",
      "Family Living Area",
      "Modern Design",
      "Prime Location",
    ],
  },
  {
    id: "executive-city-apartment",
    name: "Executive City Apartment",
    location: "Victoria Island, Lagos, Nigeria",
    type: "Apartment",
    price: "₦8,000,000 / year",
    status: "For Rent",
    bedrooms: "3",
    bathrooms: "3",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600",
    images: [],
    description:
      "A stylish city apartment offering comfortable accommodation in the heart of Victoria Island.",
    features: [
      "3 Bedrooms",
      "3 Bathrooms",
      "Modern Interior",
      "City Location",
      "For Annual Rent",
    ],
  },
  {
    id: "peaceful-garden-home",
    name: "Peaceful Garden Home",
    location: "Gwarinpa, Abuja, Nigeria",
    type: "Bungalow",
    price: "₦95,000,000",
    status: "For Sale",
    bedrooms: "3",
    bathrooms: "3",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1600",
    images: [],
    description:
      "A welcoming bungalow with comfortable living spaces in the peaceful residential area of Gwarinpa.",
    features: [
      "3 Bedrooms",
      "3 Bathrooms",
      "Private Living Space",
      "Residential Location",
    ],
  },
  {
    id: "premium-residential-plot",
    name: "Premium Residential Plot",
    location: "Epe, Lagos, Nigeria",
    type: "Land & Plot",
    price: "₦25,000,000",
    status: "For Sale",
    bedrooms: "Not applicable",
    bathrooms: "Not applicable",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600",
    images: [],
    description:
      "A residential land opportunity in Epe, Lagos, suitable for buyers exploring future property development.",
    features: [
      "Residential Land",
      "Epe, Lagos",
      "Development Opportunity",
    ],
  },
  {
    id: "prime-commercial-space",
    name: "Prime Commercial Space",
    location: "Central Business District, Abuja, Nigeria",
    type: "Commercial",
    price: "₦180,000,000",
    status: "For Sale",
    bedrooms: "Office Space",
    bathrooms: "Multiple Units",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600",
    images: [],
    description:
      "A commercial property opportunity in Abuja's Central Business District, suitable for business and investment purposes.",
    features: [
      "Commercial Property",
      "Central Business District",
      "Multiple Units",
    ],
  },
];

function formatPrice(price: number, period?: string | null) {
  const formatted = `₦${new Intl.NumberFormat("en-NG").format(price)}`;

  if (!period || period.toLowerCase() === "none") {
    return formatted;
  }

  const suffix =
    period.toLowerCase() === "yearly"
      ? " / year"
      : period.toLowerCase() === "monthly"
        ? " / month"
        : ` / ${period.toLowerCase()}`;

  return `${formatted}${suffix}`;
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let property = featuredProperties.find((item) => item.id === id);

  // New properties created in the admin dashboard use Supabase UUIDs.
  // If the ID is not one of the original featured properties, look it up in Supabase.
  if (!property) {
    const { data, error } = await supabase
      .from("properties")
      .select(
        "id, name, location, property_type, description, price, price_period, status, bedrooms, bathrooms, features, image_urls, video_url"
      )
      .eq("id", id)
      .maybeSingle();

    if (error || !data) {
      notFound();
    }

    const images = Array.isArray(data.image_urls) ? data.image_urls : [];
    const firstImage =
      images[0] ||
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600";

    property = {
      id: data.id,
      name: data.name,
      location: data.location,
      type: data.property_type,
      price: formatPrice(Number(data.price), data.price_period),
      status: data.status || "Available",
      bedrooms:
        data.bedrooms && data.bedrooms > 0
          ? String(data.bedrooms)
          : "Not specified",
      bathrooms:
        data.bathrooms && data.bathrooms > 0
          ? String(data.bathrooms)
          : "Not specified",
      image: firstImage,
      images,
      videoUrl: data.video_url,
      description:
        data.description || "Contact EVERSTEAD for more information about this property.",
      features: Array.isArray(data.features) ? data.features : [],
    };
  }

  const galleryImages =
    property.images.length > 0 ? property.images : [property.image];

  return (
    <main className="min-h-screen bg-white text-[#172c32]">
      <header className="border-b border-gray-100 px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span className="text-2xl font-bold tracking-[0.16em] text-[#17383a]">
              EVERSTEAD
            </span>
            <span className="text-[9px] tracking-[0.32em] text-[#a68b55]">
              PROPERTY & REAL ESTATE
            </span>
          </Link>

          <Link
            href="/properties"
            className="text-sm font-medium hover:text-[#a68b55]"
          >
            ← All Properties
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div
          className="h-[300px] bg-cover bg-center sm:h-[480px]"
          style={{ backgroundImage: `url('${galleryImages[0]}')` }}
        />

        {galleryImages.length > 1 && (
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {galleryImages.slice(1).map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="h-40 bg-cover bg-center sm:h-52"
                style={{ backgroundImage: `url('${image}')` }}
              />
            ))}
          </div>
        )}

        {property.videoUrl && (
          <div className="mt-6">
            <h2 className="mb-3 font-serif text-2xl text-[#17383a]">
              Property Video
            </h2>
            <video
              className="w-full max-h-[600px] bg-black"
              controls
              preload="metadata"
              src={property.videoUrl}
            >
              Your browser does not support video playback.
            </video>
          </div>
        )}

        <div className="mt-10 grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a68b55]">
              {property.type}
            </p>

            <h1 className="mt-4 font-serif text-3xl text-[#17383a] sm:text-5xl">
              {property.name}
            </h1>

            <p className="mt-4 text-sm text-gray-500">
              {property.location}
            </p>

            <div className="mt-8 border-y border-gray-200 py-6">
              <h2 className="font-serif text-2xl text-[#17383a]">
                Property Description
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-600">
                {property.description}
              </p>
            </div>

            {property.features.length > 0 && (
              <div className="mt-8">
                <h2 className="font-serif text-2xl text-[#17383a]">
                  Property Features
                </h2>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {property.features.map((feature) => (
                    <p
                      key={feature}
                      className="border border-gray-100 p-4 text-sm text-gray-600"
                    >
                      ✓ {feature}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="h-fit border border-gray-200 p-7 shadow-sm">
            <span className="bg-[#17383a] px-4 py-2 text-xs font-semibold text-white">
              {property.status}
            </span>

            <p className="mt-7 text-xs text-gray-500">Property Price</p>

            <p className="mt-2 text-2xl font-bold text-[#17383a]">
              {property.price}
            </p>

            <div className="mt-7 space-y-4 border-y border-gray-100 py-6 text-sm text-gray-600">
              <p>Bedrooms: {property.bedrooms}</p>
              <p>Bathrooms: {property.bathrooms}</p>
              <p>Property Type: {property.type}</p>
            </div>

            <Link
              href="/contact"
              className="mt-7 block bg-[#17383a] px-5 py-4 text-center text-sm font-semibold text-white transition hover:bg-[#a68b55]"
            >
              ENQUIRE ABOUT PROPERTY
            </Link>

            <p className="mt-4 text-center text-xs leading-6 text-gray-500">
              Contact EVERSTEAD for further information and property enquiries.
            </p>
          </aside>
        </div>
      </section>

      <footer className="bg-[#10292c] px-6 py-8 text-center text-sm text-gray-300">
        © 2026 EVERSTEAD. All Rights Reserved.
      </footer>
    </main>
  );
}

