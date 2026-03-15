export default function MentorMarquee() {

  const mentors = [
    {
      name: "Mr Liladhar B Kalantri",
      img: "/lila.jpeg",
    },
    {
      name: "Dr Jitendra W Walake",
      img: "/walke.jpeg",
    },
    {
      name: "Dr Lalit B Kalantri",
      img: "/kalantri.jpeg",
    },
    {
      name: "Dr Vikas Jain",
      img: "/vikas.jpeg",
    },
    {
      name: "Mr Rajesh S Goyal",
      img: "/rajesh.jpeg",
    },
  ];

  return (
    <section className="py-20 bg-[#fdfaf4] overflow-hidden">

      {/* Heading */}
      <div className="text-center mb-14">
        <p className="uppercase tracking-widest text-green-600 text-xs">
          Guidance
        </p>

        <h2 className="text-4xl font-serif">
          Our Mentors
        </h2>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden">

        <div className="flex w-max gap-8 animate-marquee hover:[animation-play-state:paused]">

          {[...mentors, ...mentors].map((mentor, i) => (

            <div
              key={i}
              className="bg-white border border-green-100 rounded-2xl p-6 w-64 text-center shadow-sm"
            >

              <img
                src={mentor.img}
                alt={mentor.name}
                className="w-20 h-20 rounded-full mx-auto object-cover mb-4"
              />

              <h4 className="font-semibold text-gray-800">
                {mentor.name}
              </h4>

              <p className="text-green-600 text-sm">
                {mentor.role}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}