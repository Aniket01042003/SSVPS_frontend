import { useEffect, useState } from "react";

export default function ResultSec() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="w-full bg-gradient-to-br from-green-50 to-white py-12 sm:py-16 lg:py-20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          {/* LEFT TEXT */}
          <div
            className={`transition-all duration-1000 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="uppercase text-xs sm:text-sm tracking-widest text-green-700 font-semibold">
              Academic Excellence
            </span>

            <h2 className="mt-3 sm:mt-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif leading-tight">
              100% Result Achievement 🎉
            </h2>

            <p className="mt-4 sm:mt-6 text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed">
              Shree Swami Vivekanand Public School proudly celebrates its
              outstanding academic performance with a 100% pass rate. Our
              students continue to excel with top scores and remarkable consistency.
            </p>

            {/* STATS GRID */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-2 gap-3 text-gray-700 text-xs sm:text-sm lg:text-base">
              <div>🏆 1st Rank: 97.2%</div>
              <div>🥈 2nd Rank: 96.2%</div>
              <div>🥉 3rd Rank: 95.6%</div>
              <div>📊 15 Students above 90%</div>
              <div>📈 32 Students above 80%</div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div
            className={`flex justify-center md:justify-end transition-all duration-1000 delay-300 ${
              loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="relative flex justify-center items-center">
              
              {/* Glow */}
              <div className="absolute w-52 sm:w-72 md:w-80 lg:w-96 h-52 sm:h-72 md:h-80 lg:h-96 bg-green-200 rounded-full blur-3xl opacity-30"></div>

              <img
                src="/sscresult.jpeg"
                alt="School Result"
                className="relative w-[68%] max-w-65 sm:max-w-sm md:max-w-md lg:max-w-lg rounded-xl shadow-2xl object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}