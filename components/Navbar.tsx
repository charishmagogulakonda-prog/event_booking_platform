"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between">
      <h1 className="font-bold text-blue-600">
        Event Booking Platform
      </h1>

      <div className="flex gap-4">
        <Link href="/events">Events</Link>
        <Link href="/login">Login</Link>
        <Link href="/register">Register</Link>
        <Link href="/my-bookings">My Bookings</Link>
      </div>
    </nav>
  );
}