"use client";

import { useEffect, useState } from "react";

export default function EventsPage() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("http://localhost:5000/events");
        const data = await res.json();
        setEvents(data);
      } catch (error) {
        console.log("Error fetching events:", error);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Events</h1>

      {events.map((event: any) => (
        <div
          key={event.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            margin: "10px 0",
          }}
        >
          <h2>{event.title}</h2>
          <p>{event.description}</p>
          <p>📍 {event.location}</p>
          <p>💰 ₹{event.price}</p>
        </div>
      ))}
    </div>
  );
}