
"use client";

import { useState } from "react";

type Props = {
  property: {
    id: string;
    name: string;
    location: string;
    type: string;
    price: string;
  };
};

export default function AddToCartButton({ property }: Props) {
  const [added, setAdded] = useState(false);

  function addToCart() {
    const savedCart = localStorage.getItem("everstead-cart");
    let cart = [];

    try {
      cart = savedCart ? JSON.parse(savedCart) : [];
      if (!Array.isArray(cart)) cart = [];
    } catch {
      cart = [];
    }

    const alreadyAdded = cart.some(
      (item: { id: string }) => item.id === property.id
    );

    if (!alreadyAdded) {
      const updatedCart = [...cart, property];

      localStorage.setItem(
        "everstead-cart",
        JSON.stringify(updatedCart)
      );

      window.dispatchEvent(new Event("cartUpdated"));
    }

    setAdded(true);
  }

  return (
    <button
      onClick={addToCart}
      className="rounded-lg bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-700"
    >
      {added ? "Added to Cart ✓" : "Add to Cart"}
    </button>
  );
}
