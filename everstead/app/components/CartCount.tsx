
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    function updateCount() {
      const savedCart = localStorage.getItem("everstead-cart");

      try {
        const items = savedCart ? JSON.parse(savedCart) : [];
        setCount(Array.isArray(items) ? items.length : 0);
      } catch {
        setCount(0);
      }
    }

    updateCount();

    window.addEventListener("storage", updateCount);
    window.addEventListener("cartUpdated", updateCount);

    return () => {
      window.removeEventListener("storage", updateCount);
      window.removeEventListener("cartUpdated", updateCount);
    };
  }, []);

  return (
    <Link href="/cart" className="hover:text-[#a68b55]">
      Cart 🛒 ({count})
    </Link>
  );
}
