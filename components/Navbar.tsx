"use client";

import Link from "next/link";
import { useState } from "react";
import { OutlineButton } from "./Button";
import { signIn } from "next-auth/react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative z-20 flex items-center justify-between px-6 md:px-10 py-2">
      <div className="flex items-center gap-2">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L13.8 9H21L15.1 13.5L17.4 21L12 16.9L6.6 21L8.9 13.5L3 9H10.2Z"
            fill="#B45309"
          />
        </svg>
        <span
          className="text-amber-900 font-bold text-lg tracking-wide"
          style={{ fontFamily: "Georgia, serif" }}
        >
          VedJyotish
        </span>
      </div>

      <div className="hidden md:flex items-center gap-7">
        {["Home", "About", "Book Now", "Contact Us"].map(
          (item) => (
            <Link
              key={item}
              href="#"
              className="text-amber-800 text-sm font-medium tracking-wide hover:text-amber-600 transition-colors"
            >
              {item}
            </Link>
          )
        )}
      </div>
        <div className="hidden md:block">
            <OutlineButton onClick={() => {
              signIn("google");
            }}>
                Register
            </OutlineButton>
        </div>
        <button
        className="
            md:hidden
            relative w-10 h-10
            flex items-center justify-center
            rounded-lg
            text-body
            hover:bg-amber-100/60
            transition-all duration-300
            cursor-pointer
        "
        onClick={() => setMenuOpen(!menuOpen)}
        >
        <span
            className={`
            absolute h-0.5 w-5 bg-current rounded transition-all duration-300
            ${menuOpen ? "rotate-45" : "-translate-y-1.5"}
            `}
        />
        <span
            className={`
            absolute h-0.5 w-5 bg-current rounded transition-all duration-300
            ${menuOpen ? "opacity-0" : ""}
            `}
        />
        <span
            className={`
            absolute h-0.5 w-5 bg-current rounded transition-all duration-300
            ${menuOpen ? "-rotate-45" : "translate-y-1.5"}
            `}
        />
        </button>

        <div
        className={`
        absolute top-full left-0 right-0 z-30 md:hidden

        bg-[linear-gradient(180deg,#F59E0B_-12%,#FDE68A_40%,#FEF3C7_75%,#FDF6E3_100%)]

        flex flex-col items-center gap-5
        py-6

        transition-all duration-300 ease-out

        ${
        menuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }
        `}
        >
        {["Home", "About", "Book Now", "Contact Us"].map(
            (item, i) => (
            <Link
                key={item}
                href="#"
                className="
                text-amber-800 text-sm font-medium tracking-wide

                transition-all duration-200
                hover:text-amber-900 hover:scale-105
                "
                style={{
                transitionDelay: `${i * 60}ms`,
                }}
                onClick={() => setMenuOpen(false)}
            >
                {item}
            </Link>
            )
        )}

        <OutlineButton onClick={() => {}} >Register</OutlineButton>
        </div>
    </nav>
  );
}