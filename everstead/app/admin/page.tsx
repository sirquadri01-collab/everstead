
"use client";

import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

type Property = {
  id: string;
  name: string;
  location: string;
  property_type: string;
  description: string | null;
  price: number;
  price_period: string;
  status: string;
  bedrooms: number;
  bathrooms: number;
  features: string[];
  image_urls: string[];
  video_url: string | null;
};

const emptyForm = {
  name: "",
  location: "",
  property_type: "Apartment",
  description: "",
  price: "",
  price_period: "Yearly",
  status: "For Sale",
  bedrooms: "0",
  bathrooms: "0",
  features: "",
};

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [properties, setProperties] = useState<Property[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [photos, setPhotos] = useState<File[]>([]);
  const [video, setVideo] = useState<File | null>(null);

  useEffect(() => {
    async function checkSession() {
      const { data } = await supabase.auth.getSession();

      if (data.session?.user) {
        await verifyAdmin(data.session.user);
      }

      setLoading(false);
    }

    checkSession();
  }, []);

  async function verifyAdmin(currentUser: any) {
    const { data, error } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", currentUser.id)
      .maybeSingle();

    if (error || !data) {
      await supabase.auth.signOut();
      setUser(null);
      setMessage("This account does not have administrator access.");
      return;
    }

    setUser(currentUser);
    setMessage("");
    await loadProperties();
  }

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      setMessage(error?.message || "Login failed.");
      setLoading(false);
      return;
    }

    await verifyAdmin(data.user);
    setLoading(false);
  }

  async function logout() {
    await supabase.auth.signOut();
    setUser(null);
    setProperties([]);
    setMessage("You have logged out.");
  }

  async function loadProperties() {
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage("Could not load properties: " + error.message);
      return;
    }

    setProperties((data || []) as Property[]);
  }

  function updateForm(field: string, value: string) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  async function uploadFile(file: File, folder: string) {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const filePath = `${user.id}/${Date.now()}-${folder}-${safeName}`;

    const { error } = await supabase.storage
      .from("property-media")
      .upload(filePath, file, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      throw new Error(error.message);
    }

    const { data } = supabase.storage
      .from("property-media")
      .getPublicUrl(filePath);

    return data.publicUrl;
  }

  function editProperty(property: Property) {
    setEditingId(property.id);
    setForm({
      name: property.name,
      location: property.location,
      property_type: property.property_type,
      description: property.description || "",
      price: String(property.price),
      price_period: property.price_period || "Yearly",
      status: property.status || "For Sale",
      bedrooms: String(property.bedrooms || 0),
      bathrooms: String(property.bathrooms || 0),
      features: (property.features || []).join(", "),
    });

    setPhotos([]);
    setVideo(null);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setPhotos([]);
    setVideo(null);
  }

  async function saveProperty(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!user) return;

    setSaving(true);
    setMessage("");

    try {
      const existing = editingId
        ? properties.find((item) => item.id === editingId)
        : null;

      const imageUrls = [...(existing?.image_urls || [])];

      for (const photo of photos) {
        const url = await uploadFile(photo, "photo");
        imageUrls.push(url);
      }

      let videoUrl = existing?.video_url || null;

      if (video) {
        videoUrl = await uploadFile(video, "video");
      }

      const propertyData = {
        name: form.name.trim(),
        location: form.location.trim(),
        property_type: form.property_type,
        description: form.description.trim(),
        price: Number(form.price),
        price_period: form.price_period,
        status: form.status,
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        features: form.features
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        image_urls: imageUrls,
        video_url: videoUrl,
        updated_at: new Date().toISOString(),
      };

      if (editingId) {
        const { error } = await supabase
          .from("properties")
          .update(propertyData)
          .eq("id", editingId);

        if (error) throw new Error(error.message);

        setMessage("Property updated successfully.");
      } else {
        const { error } = await supabase
          .from("properties")
          .insert(propertyData);

        if (error) throw new Error(error.message);

        setMessage("New property added successfully.");
      }

      resetForm();
      await loadProperties();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong while saving."
      );
    }

    setSaving(false);
  }

  async function deleteProperty(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this property?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("properties")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage("Could not delete property: " + error.message);
      return;
    }

    if (editingId === id) resetForm();

    setMessage("Property deleted successfully.");
    await loadProperties();
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f7f6f2]">
        <p className="text-gray-600">Loading EVERSTEAD Admin...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f7f6f2] px-5">
        <form
          onSubmit={login}
          className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg"
        >
          <h1 className="text-3xl font-bold text-[#17383a]">
            EVERSTEAD
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Administrator Login
          </p>

          <label className="mt-7 block text-sm font-semibold">
            Email Address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-lg border p-3"
            placeholder="Your admin email"
          />

          <label className="mt-5 block text-sm font-semibold">
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-lg border p-3"
            placeholder="Your password"
          />

          {message && (
            <p className="mt-4 text-sm text-red-600">{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-7 w-full rounded-lg bg-[#17383a] p-3 font-semibold text-white hover:bg-[#245456] disabled:opacity-50"
          >
            Log In
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#17383a]">
              EVERSTEAD
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Property Management Dashboard
            </p>
          </div>

          <button
            onClick={logout}
            className="rounded-lg border border-[#17383a] px-5 py-2 text-sm font-semibold text-[#17383a]"
          >
            Log Out
          </button>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Total Properties</p>
            <p className="mt-2 text-3xl font-bold text-[#17383a]">
              {properties.length}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">For Sale or Rent</p>
            <p className="mt-2 text-3xl font-bold text-[#17383a]">
              {properties.filter(
                (item) =>
                  item.status === "For Sale" ||
                  item.status === "For Rent"
              ).length}
            </p>
          </div>
        </section>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-[#17383a]">
            {editingId ? "Edit Property" : "Add New Property"}
          </h2>

          <form onSubmit={saveProperty} className="mt-6 space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="text-sm font-semibold">Property Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => updateForm("name", e.target.value)}
                  className="mt-2 w-full rounded-lg border p-3"
                  placeholder="e.g. Modern Family Apartment"
                />
              </div>

              <div>
                <label className="text-sm font-semibold">Location</label>
                <input
                  required
                  value={form.location}
                  onChange={(e) => updateForm("location", e.target.value)}
                  className="mt-2 w-full rounded-lg border p-3"
                  placeholder="e.g. Imola, Ilesa, Osun State"
                />
              </div>

              <div>
                <label className="text-sm font-semibold">Property Type</label>
                <select
                  value={form.property_type}
                  onChange={(e) => updateForm("property_type", e.target.value)}
                  className="mt-2 w-full rounded-lg border p-3"
                >
                  <option>Apartment</option>
                  <option>Duplex</option>
                  <option>House</option>
                  <option>Bungalow</option>
                  <option>Land & Plot</option>
                  <option>Commercial</option>
                  <option>Office Space</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold">Price (₦)</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={form.price}
                  onChange={(e) => updateForm("price", e.target.value)}
                  className="mt-2 w-full rounded-lg border p-3"
                  placeholder="e.g. 1500000"
                />
              </div>

              <div>
                <label className="text-sm font-semibold">Price Period</label>
                <select
                  value={form.price_period}
                  onChange={(e) => updateForm("price_period", e.target.value)}
                  className="mt-2 w-full rounded-lg border p-3"
                >
                  <option>Yearly</option>
                  <option>Monthly</option>
                  <option>One-time</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold">Availability</label>
                <select
                  value={form.status}
                  onChange={(e) => updateForm("status", e.target.value)}
                  className="mt-2 w-full rounded-lg border p-3"
                >
                  <option>For Sale</option>
                  <option>For Rent</option>
                  <option>For Lease</option>
                  <option>Rented</option>
                  <option>Sold</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold">Bedrooms</label>
                <input
                  type="number"
                  min="0"
                  value={form.bedrooms}
                  onChange={(e) => updateForm("bedrooms", e.target.value)}
                  className="mt-2 w-full rounded-lg border p-3"
                />
              </div>

              <div>
                <label className="text-sm font-semibold">Bathrooms</label>
                <input
                  type="number"
                  min="0"
                  value={form.bathrooms}
                  onChange={(e) => updateForm("bathrooms", e.target.value)}
                  className="mt-2 w-full rounded-lg border p-3"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold">Description</label>
              <textarea
                rows={5}
                value={form.description}
                onChange={(e) => updateForm("description", e.target.value)}
                className="mt-2 w-full rounded-lg border p-3"
                placeholder="Describe the property..."
              />
            </div>

            <div>
              <label className="text-sm font-semibold">
                Property Features
              </label>
              <input
                value={form.features}
                onChange={(e) => updateForm("features", e.target.value)}
                className="mt-2 w-full rounded-lg border p-3"
                placeholder="All rooms en-suite, running water, prepaid meter"
              />
              <p className="mt-1 text-xs text-gray-500">
                Separate each feature with a comma.
              </p>
            </div>

            <div>
              <label className="text-sm font-semibold">
                Upload Property Photos
              </label>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setPhotos(Array.from(e.target.files || []))}
                className="mt-2 block w-full rounded-lg border p-3"
              />
              <p className="mt-1 text-xs text-gray-500">
                You can select multiple photos at once.
              </p>
            </div>

            <div>
              <label className="text-sm font-semibold">
                Upload Property Video
              </label>
              <input
                type="file"
                accept="video/*"
                onChange={(e) => setVideo(e.target.files?.[0] || null)}
                className="mt-2 block w-full rounded-lg border p-3"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-[#17383a] px-7 py-3 font-semibold text-white disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Property"
                    : "Save Property"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border px-7 py-3 font-semibold"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          {message && (
            <p className="mt-5 rounded-lg bg-gray-100 p-3 text-sm text-[#17383a]">
              {message}
            </p>
          )}
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-[#17383a]">
            Manage Properties
          </h2>

          <div className="mt-5 space-y-4">
            {properties.length === 0 && (
              <div className="rounded-xl bg-white p-6 text-gray-500">
                No properties have been added yet.
              </div>
            )}

            {properties.map((property) => (
              <div
                key={property.id}
                className="flex flex-col justify-between gap-4 rounded-xl bg-white p-5 shadow-sm md:flex-row md:items-center"
              >
                <div>
                  <h3 className="font-bold text-[#17383a]">
                    {property.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {property.location} · {property.property_type}
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    ₦{Number(property.price).toLocaleString("en-NG")}
                    {property.price_period === "Yearly"
                      ? "/year"
                      : property.price_period === "Monthly"
                        ? "/month"
                        : ""}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {property.status}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => editProperty(property)}
                    className="rounded-lg border border-[#17383a] px-4 py-2 text-sm font-semibold text-[#17383a]"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteProperty(property.id)}
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
