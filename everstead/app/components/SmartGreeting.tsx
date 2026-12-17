
"use client";

import { useEffect, useState } from "react";

function getEasterDate(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;

  return { month, day };
}

function getSpecialGreeting(date: Date) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const year = date.getFullYear();

  if (month === 1 && day === 1) {
    return "Happy New Year! Welcome to a year of new opportunities.";
  }

  if (month === 12 && day === 25) {
    return "Merry Christmas! Wishing you peace, joy and happiness.";
  }

  if (month === 10 && day === 1) {
    return "Happy Independence Day, Nigeria!";
  }

  const easter = getEasterDate(year);

  if (month === easter.month && day === easter.day) {
    return "Happy Easter! Wishing you peace and renewed hope.";
  }

  // Islamic calendar dates are calculated using the browser's
  // Islamic Umm al-Qura calendar. Local moon sightings may differ.

  try {
    const islamicParts = new Intl.DateTimeFormat(
      "en-u-ca-islamic-umalqura-nu-latn",
      {
        month: "numeric",
        day: "numeric",
      }
    ).formatToParts(date);

    const islamicMonth = Number(
      islamicParts.find((part) => part.type === "month")?.value
    );

    const islamicDay = Number(
      islamicParts.find((part) => part.type === "day")?.value
    );

    if (islamicMonth === 10 && islamicDay === 1) {
      return "Eid Mubarak! Wishing you joy, peace and blessings.";
    }

    if (islamicMonth === 12 && islamicDay === 10) {
      return "Eid al-Adha Mubarak! Wishing you peace and blessings.";
    }
  } catch {
    // Continue with the normal greeting if the calendar is unavailable.
  }

  return null;
}

export default function SmartGreeting() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    function updateGreeting() {
      const now = new Date();

      const specialGreeting = getSpecialGreeting(now);

      if (specialGreeting) {
        setMessage(specialGreeting);
        return;
      }

      const hour = now.getHours();

      if (hour >= 5 && hour < 12) {
        setMessage("Good Morning! Welcome to EVERSTEAD.");
      } else if (hour >= 12 && hour < 17) {
        setMessage("Good Afternoon! Welcome to EVERSTEAD.");
      } else if (hour >= 17 && hour < 21) {
        setMessage("Good Evening! Welcome to EVERSTEAD.");
      } else {
        setMessage("Welcome to EVERSTEAD. Your next property journey starts here.");
      }
    }

    updateGreeting();

    const interval = setInterval(updateGreeting, 60000);

    return () => clearInterval(interval);
  }, []);

  if (!message) return null;

  return (
    <div className="border-b border-[#d5bd8c]/30 bg-[#10292c] px-5 py-4 text-center">
      <p className="text-sm font-medium tracking-wide text-[#f5f0e6] sm:text-base">
        {message}
      </p>
    </div>
  );
}
