import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;

const properties = [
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
    description:
      "A commercial property opportunity in Abuja's Central Business District, suitable for business and investment purposes.",
    features: [
      "Commercial Property",
      "Central Business District",
      "Multiple Units",
    ],
  },
];

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const property = properties.find((item) => item.id === id);

  if (!property) {
    notFound();
  }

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
          style={{ backgroundImage: `url('${property.image}')` }}
        />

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
          </div>

          <aside className="h-fit border border-gray-200 p-7 shadow-sm">
            <span className="bg-[#17383a] px-4 py-2 text-xs font-semibold text-white">
              {property.status}
            </span>

            <p className="mt-7 text-xs text-gray-500">
              Property Price
            </p>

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
