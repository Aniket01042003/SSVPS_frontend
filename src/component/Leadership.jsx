export default function MentorMarquee() {

  const mentors = [
    {
      name: "Prof. Rajiv Kulkarni",
      role: "Academic Mentor",
      img: "https://randomuser.me/api/portraits/men/14.jpg",
    },
    {
      name: "Dr. Neha Deshpande",
      role: "Education Advisor",
      img: "https://randomuser.me/api/portraits/women/19.jpg",
    },
    {
      name: "Mr. Amit Verma",
      role: "Career Mentor",
      img: "https://randomuser.me/api/portraits/men/23.jpg",
    },
    {
      name: "Mrs. Kavita Sharma",
      role: "Student Development",
      img: "https://randomuser.me/api/portraits/women/31.jpg",
    },
    {
      name: "Mrs. Kavita Sharma",
      role: "Student Development",
      img: "https://randomuser.me/api/portraits/women/31.jpg",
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