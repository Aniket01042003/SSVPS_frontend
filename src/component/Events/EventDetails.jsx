import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { API_BASE_URL } from "../../Config/apiConfig.js";

export default function EventDetails({ setVal }) {

  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [loading, setLoading] = useState(true);

  /* -------- Fetch Event -------- */

  const fetchEvent = async () => {
    try {

      setLoading(true);

      const res = await axios.get(`${API_BASE_URL}/events/${id}`);
      const data = res.data;

      setEvent(data);
      setActiveImage(data.masterImg?.url);

    } catch (error) {
      console.error("Event fetch error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setVal("Events");
    window.scrollTo({ top: 0, behavior: "smooth" });
    fetchEvent();
  }, [setVal, id]);

  /* -------- Loading -------- */

  if (loading) {
    return (
      <section className="py-20 bg-linear-to-b from-[#fdfaf4] to-white px-6 animate-pulse">
        <div className="max-w-6xl mx-auto">

          {/* Back button skeleton */}
          <div className="mb-10 w-40 h-8 bg-gray-200 rounded-full"></div>

          {/* Title skeleton */}
          <div className="mb-10">
            <div className="h-10 w-2/3 bg-gray-200 rounded mb-4"></div>
            <div className="h-6 w-32 bg-gray-200 rounded-full"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">

            {/* Image section skeleton */}
            <div className="bg-white rounded-2xl shadow-md p-4">

              {/* Main image */}
              <div className="w-full h-80 bg-gray-200 rounded-xl"></div>

              {/* Thumbnail skeletons */}
              <div className="grid grid-cols-5 gap-3 mt-4">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="h-16 w-full bg-gray-200 rounded-lg"
                  ></div>
                ))}
              </div>

            </div>

            {/* Event info skeleton */}
            <div className="bg-white rounded-2xl shadow-md p-8">

              <div className="h-6 w-40 bg-gray-200 rounded mb-4"></div>

              <div className="h-4 w-32 bg-gray-200 rounded mb-4"></div>

              <div className="space-y-3">
                <div className="h-4 w-full bg-gray-200 rounded"></div>
                <div className="h-4 w-full bg-gray-200 rounded"></div>
                <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
                <div className="h-4 w-4/6 bg-gray-200 rounded"></div>
              </div>

              <div className="mt-8 border-t pt-4">
                <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
              </div>

            </div>

          </div>

        </div>
      </section>
    );
  }

  if (!event) {
    return (
      <div className="py-32 text-center text-red-500">
        Event not found
      </div>
    );
  }

  return (
    <section className="py-20 bg-linear-to-b from-[#fdfaf4] to-white px-6">

      <div className="max-w-6xl mx-auto">

        {/* Back Button */}

        <button
          onClick={() => navigate("/events")}
          className="mb-10 text-sm cursor-pointer font-semibold text-green-700 bg-green-100 px-4 py-2 rounded-full hover:bg-green-200"
        >
          ← Back to Events
        </button>

        {/* Header */}

        <div className="mb-10">

          <h1 className="text-4xl font-serif text-gray-900">
            {event.eventname}
          </h1>

          <span className="inline-block mt-3 text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
            {new Date(event.date).toLocaleDateString()}
          </span>

        </div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Image Section */}

          <div className="bg-white rounded-2xl shadow-md p-4">

            {/* Main Image */}

            <div className="overflow-hidden rounded-xl">

              <img
                src={activeImage}
                alt={event.eventname}
                className="w-full h-75 object-contain"
              />

            </div>

            {/* Thumbnails */}

            <div className="grid grid-cols-5 gap-3 mt-4">

              {/* Master Image */}

              {event?.masterImg?.url && (

                <div
                  onClick={() => setActiveImage(event.masterImg.url)}
                  className={`cursor-pointer rounded-lg overflow-hidden border
                  ${activeImage === event.masterImg.url ? "border-green-500" : ""}`}
                >

                  <img
                    src={event.masterImg.url}
                    className="h-16 w-full object-cover"
                  />

                </div>

              )}

              {/* Sub Images */}

              {event?.subimage?.map((img) => (

                <div
                  key={img._id}
                  onClick={() => setActiveImage(img.url)}
                  className={`cursor-pointer rounded-lg overflow-hidden border
                  ${activeImage === img.url ? "border-green-500" : ""}`}
                >

                  <img
                    src={img.url}
                    className="h-16 w-full object-cover"
                  />

                </div>

              ))}

            </div>

          </div>

          {/* Event Info */}

          <div className="bg-white rounded-2xl shadow-md p-8">

            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Event Details
            </h2>

            <p className="text-gray-600 mb-4">
              {new Date(event.date).toLocaleDateString()}
            </p>

            <p className="text-gray-600 leading-relaxed">
              {event.description}
            </p>

            <div className="mt-8 border-t pt-4 text-sm text-gray-500">
              Photos from the event gallery. Click thumbnails to preview images.
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
