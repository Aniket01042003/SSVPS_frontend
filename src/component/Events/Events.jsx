import { useEffect } from "react";
import EventCard from "./EventCard";

export default function Events({setVal}) {

  const events = [
    {
      id: 1,
      title: "Annual Sports Day",
      date: "12 January 2025",
      image: "eg.jpeg",
    },
    {
      id: 2,
      title: "Independence Day Celebration",
      date: "15 August 2025",
      image: "eg.jpeg",
    },
    {
      id: 3,
      title: "Science Exhibition",
      date: "20 September 2025",
      image: "eg.jpeg",
    },
    {
      id: 4,
      title: "Annual Cultural Program",
      date: "5 December 2025",
      image: "eg.jpeg",
    },
  ];

  useEffect(()=>{
    setVal("Events");
    window.scrollTo({ top: 0, behavior: "smooth" })
  },[setVal])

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

          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}

        </div>

        {/* Pagination */}

        <div className="flex justify-center mt-16 gap-3">

          <button className="px-4 py-2 border rounded-lg bg-white hover:bg-green-50">
            Prev
          </button>

          <button className="px-4 py-2 bg-green-600 text-white rounded-lg">
            1
          </button>

          <button className="px-4 py-2 border rounded-lg hover:bg-green-50">
            2
          </button>

          <button className="px-4 py-2 border rounded-lg hover:bg-green-50">
            3
          </button>

          <button className="px-4 py-2 border rounded-lg bg-white hover:bg-green-50">
            Next
          </button>

        </div>

      </div>

    </section>
  );
}