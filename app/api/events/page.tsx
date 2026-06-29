"use client";

import { useEffect, useState } from "react";

export default function EventsPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/events")
      .then((res) => res.json())
      .then((data) => setEvents(data));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-8">
        🎉 Upcoming Events
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {events.map((event: any) => (
          <div
            key={event.id}
            className="bg-white shadow-lg rounded-xl p-5 hover:shadow-2xl transition"
          >
            <h2 className="text-xl font-bold text-blue-600">
              {event.title}
            </h2>

            <p className="text-gray-600 mt-2">
              {event.description}
            </p>

            <div className="mt-3 text-sm text-gray-500">
              📍 {event.location}
            </div>

            <div className="mt-2 font-semibold">
              💰 ₹{event.price}
            </div>

            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
              Book Event
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}