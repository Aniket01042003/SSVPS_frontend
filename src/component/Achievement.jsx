import { useEffect, useRef, useState } from "react";

const StatCard = ({ value, suffix = "+", label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {

    const observer = new IntersectionObserver(
      ([entry]) => {

        if (entry.isIntersecting && !started.current) {

          started.current = true;

          let start = 0;
          const duration = 1200;
          const increment = value / (duration / 16);

          const counter = setInterval(() => {

            start += increment;

            if (start >= value) {
              setCount(value);
              clearInterval(counter);
            } else {
              setCount(Math.floor(start));
            }

          }, 16);

        }

      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();

  }, [value]);

  return (
    <div
      ref={ref}
      className="bg-white/10 backdrop-blur rounded-xl p-8 text-center"
    >
      <h3 className="text-4xl sm:text-5xl font-bold text-white">
        {count}
        {suffix}
      </h3>

      <p className="mt-3 text-sm tracking-wide text-green-100 uppercase">
        {label}
      </p>
    </div>
  );
};

export default function Achievements() {

  return (

    <section className="py-20 bg-green-600 text-white">

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">

          <p className="uppercase tracking-widest text-green-100 text-xs">
            Our Achievements
          </p>

          <h2 className="text-3xl sm:text-4xl font-serif mt-4">
            Growing With Excellence
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          <StatCard value={25} label="Years of Excellence" />

          <StatCard value={1200} label="Students" />

          <StatCard value={60} label="Qualified Teachers" />

          <StatCard value={100} suffix="%" label="Board Results" />

        </div>

      </div>

    </section>
  );
}
