import { useEffect, useState } from "react";
import EventCard from "./EventCard";
import axios from "axios";
import { API_BASE_URL } from "../../Config/apiConfig.js";

export default function Events({ setVal }) {

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEvents = async () => {
    try {
      setLoading(true);

      const res = await axios.get(`${API_BASE_URL}/events`);

      setEvents(res.data.data); // adjust if your API structure differs
    } catch (error) {
      console.error("Event fetch error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setVal("Events");
    window.scrollTo({ top: 0, behavior: "smooth" });

    fetchEvents();
  }, [setVal]);

  return (
    <section className="py-24 bg-[#fdfaf4] px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase text-green-600 tracking-widest text-xs">
            School Events
          </p>

          <h1 className="text-4xl md:text-5xl font-serif mt-4">
            Our <span className="text-green-600">Events</span>
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-6">
            Explore the memorable moments and celebrations that make our
            school life vibrant and inspiring.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {loading
            ? [...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl shadow-md overflow-hidden animate-pulse"
                >
                  <div className="h-56 bg-gray-200"></div>
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                    <div className="h-5 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))
            : events.map((event) => (
                <EventCard
                  key={event._id}
                  event={{
                    id: event._id,
                    title: event.eventname,
                    date:(event?.date) && new Date(event?.date).toLocaleDateString(),
                    image: event.masterImg?.url,
                  }}
                />
              ))}

        </div>

      </div>
    </section>
  );
}