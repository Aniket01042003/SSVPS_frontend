import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  
  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="w-full bg-linear-to-br from-green-100 to-[#fdfaf4] pt-24 pb-16">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* TEXT SECTION */}
          <div
            className={`text-center md:text-left transition-all duration-1000 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="text-xs sm:text-lg uppercase tracking-widest text-green-700">
              Admissions Open 2026
            </span>

            <h1 className="font-serif mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight">
              Shree Swami{" "}
              <span className="text-green-600 italic">Vivekanand</span>{" "}
              Public School
            </h1>

            <p className="mt-6 text-gray-600 leading-relaxed text-base sm:text-lg max-w-xl mx-auto md:mx-0">
              Where ancient wisdom meets modern education — nurturing curious
              minds, compassionate hearts and courageous spirits.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">

              {/* <a
                href="#admissions"
                className="bg-green-500 hover:bg-green-600 transition text-white px-7 py-3 rounded-full shadow-md text-sm sm:text-base"
              >
                Apply Now
              </a> */}

              <Link
                to="/contact"
                className="border border-gray-300 hover:bg-gray-100 transition px-7 py-3 rounded-full text-sm sm:text-base"
              >
                Discover School
              </Link>

            </div>
          </div>

          {/* IMAGE SECTION */}
          <div
            className={`flex justify-center transition-all duration-1000 delay-300 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="relative flex justify-center items-center">

              {/* Glow */}
              <div className="absolute w-56 sm:w-72 md:w-80 lg:w-96 h-56 sm:h-72 md:h-80 lg:h-96 bg-green-200 rounded-full blur-3xl opacity-40"></div>

              <img
                src="/logo.png"
                alt="Swami Vivekananda"
                className="relative w-48 sm:w-60 md:w-72 lg:w-80 object-contain drop-shadow-xl"
              />

            </div>
          </div>

        </div>

      </div>

    </section>
  );
}