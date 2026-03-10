import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

export default function Testimonials() {
  const data = [
    {
      name: "Rahul",
      review: "Amazing teachers and a great environment for learning.",
    },
    {
      name: "Priya",
      review: "Best institute with excellent facilities and supportive staff.",
    },
    {
      name: "Amit",
      review: "This school helped me achieve my academic goals successfully.",
    },
  ];

  return (
    <section className="py-24 bg-[#fdfaf4] px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-widest text-green-600 text-xs">
            What People Say
          </p>

          <h2 className="text-4xl md:text-5xl font-serif mt-4">
            Testimonials
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {data.map((item, i) => (
            <div
              key={i}
              className="bg-white border border-green-100 p-8 rounded-2xl shadow-sm hover:shadow-xl transition"
            >

              {/* Quote Icon */}
              <FaQuoteLeft className="text-green-500 text-2xl mb-4" />

              {/* Review */}
              <p className="text-gray-600 leading-relaxed mb-6">
                {item.review}
              </p>

              {/* Name */}
              <h4 className="font-semibold text-gray-800">
                — {item.name}
              </h4>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}