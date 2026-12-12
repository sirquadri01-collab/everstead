
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartCount() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    function updateCount() {
      try {
        const savedCart = localStorage.getItem("everstead-cart");
        const items = savedCart ? JSON.parse(savedCart) : [];

        setCount(Array.isArray(items) ? items.length : 0);
      } catch {
        setCount(0);
      }
    }

    updateCount();

    const timer = window.setInterval(updateCount, 500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <Link
      href="/cart"
      className="font-medium text-[#17383a] hover:text-[#a68b55]"
    >
      Cart 🛒
      <span className="ml-1 rounded-full bg-[#a68b55] px-2 py-1 text-xs text-white">
        {count}
      </span>
    </Link>
  );
}
