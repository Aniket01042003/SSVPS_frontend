import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";

export default function EventDetails({ setVal }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const event = {
    title: "Annual Sports Day",
    date: "12 January 2025",
    mainImage: "/eg.jpeg",
    images: [
      "/eg.jpeg",
      "/eg.jpeg",
      "/logo.png",
      "/eg.jpeg",
      "/eg.jpeg",
      "/eg.jpeg",
    ],
    description:
      "Our Annual Sports Day was celebrated with great enthusiasm. Students participated in various athletic events including races, relay competitions, and team games. The event promoted teamwork, discipline, and sportsmanship among students.",
  };

  const [activeImage, setActiveImage] = useState(event.mainImage);

  useEffect(() => {
    setVal("Events");
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [setVal, id]);

  return (
    <section className="py-20 bg-linear-to-b from-[#fdfaf4] to-white px-6">

      <div className="max-w-6xl mx-auto">

        {/* Back Button */}

        <button
          onClick={() => navigate("/events")}
          className="mb-10 text-sm font-semibold text-green-700 bg-green-50 px-4 py-2 rounded-full hover:bg-green-100 transition"
        >
          ← Back to Events
        </button>

        {/* Header */}

        <div className="mb-10">

          <h1 className="text-4xl font-serif text-gray-900">
            {event.title}
          </h1>

          <span className="inline-block mt-3 text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
            {event.date}
          </span>

        </div>

        {/* Main Layout */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Image Section */}

          <div className="bg-white rounded-2xl shadow-md p-4">

            {/* Main Image */}

            <div className="overflow-hidden rounded-xl">

              <img
                src={activeImage}
                alt={event.title}
                className="w-full h-75 object-cover transition duration-500 hover:scale-105"
              />

            </div>

            {/* Thumbnails */}

            <div className="grid grid-cols-5 gap-3 mt-4">

              {event.images.map((img, i) => (

                <div
                  key={i}
                  onClick={() => setActiveImage(img)}
                  className={`cursor-pointer rounded-lg overflow-hidden border transition transform
                  
                  ${activeImage === img
                      ? "border-green-500 scale-105 shadow"
                      : "hover:scale-105 hover:shadow-sm"
                    }`}
                >

                  <img
                    src={img}
                    className="h-16 w-full object-cover"
                  />

                </div>

              ))}

            </div>

          </div>

          {/* Event Info */}

          <div className="bg-white rounded-2xl shadow-md p-8 flex flex-col justify-between">

            <div>

              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Event Details
              </h2>

              <p className="text-gray-600 leading-relaxed">
                {event.description}
              </p>

            </div>

            {/* Small Highlight */}

            <div className="mt-8 border-t pt-4 text-sm text-gray-500">
              Photos from the event gallery. Click thumbnails to preview images.
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}