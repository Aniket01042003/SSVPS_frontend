import React from "react";

export default function Faculty() {
  return (
    <section className="py-15 bg-[#fdfaf4] px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="uppercase tracking-widest text-green-600 text-xs">
            Our Teachers
          </p>

          <h2 className="text-4xl md:text-5xl font-serif mt-4">
            Faculty & <span className="text-green-600">Teaching Approach</span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="bg-white border border-green-100 shadow-lg rounded-3xl p-10 md:p-14 space-y-6 leading-relaxed text-gray-700">

          <p className="font-semibold text-lg text-gray-800">
            At Shree Swami Vivekanand Public School
          </p>

          <p>
            Quality teaching and a strong student-teacher relationship form the
            foundation of our highly scholastic program.
          </p>

          <p>
            All our teachers possess two special qualities that distinguish a
            good teacher – <span className="font-semibold">patience</span> and{" "}
            <span className="font-semibold">understanding</span>.
          </p>

          <p>
            They encourage the development of each child by providing security
            and warmth, emphasizing self-discipline rather than authority and
            encouragement rather than punishment.
          </p>

          <p>
            Our teachers are selected after careful consideration of various
            qualities and professional standards, ensuring that only the best
            educators join our institution.
          </p>

          <p>
            Never satisfied with traditional methods alone, they constantly
            explore innovative and effective ways to share knowledge, bringing
            life to their teaching and enabling students to go beyond rote
            learning.
          </p>

          <p>
            Our teachers are here because they truly love teaching and working
            with children, creating a dynamic, challenging, interesting and
            exciting learning atmosphere.
          </p>

          <p>
            All this is possible through our continuous and comprehensive
            in-service orientation, education and training programs conducted
            through self-motivated school-based activities.
          </p>

          {/* Highlight Quote */}
          <div className="mt-10 border-l-4 border-green-500 pl-6 italic text-gray-800 text-lg">
            “Lifelong-learning teachers create lifelong-learning students.”
          </div>

        </div>
      </div>
    </section>
  );
}