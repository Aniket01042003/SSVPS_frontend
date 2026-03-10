const classes = [
  {
    title: "Primary School",
    range: "Class I – V",
    desc: "A nurturing environment where young learners build strong academic foundations through activity-based and creative learning.",
    points: [
      "Activity based learning",
      "Basic language & numeracy",
      "Art, music & creativity",
      "Moral value education"
    ]
  },
  {
    title: "Middle School",
    range: "Class VI – VIII",
    desc: "Students develop analytical thinking, teamwork and leadership through experiential and project-based learning.",
    points: [
      "Science & technology exposure",
      "Leadership activities",
      "Sports and physical training",
      "Cultural & co-curricular programs"
    ]
  },
  {
    title: "Secondary School",
    range: "Class IX – XII",
    desc: "Focused academic excellence preparing students for board exams, higher education and future careers.",
    points: [
      "Science, Commerce & Humanities",
      "Career guidance programs",
      "Advanced laboratory learning",
      "Competitive exam preparation"
    ]
  }
];

export default function Classes() {
  return (
    <section id="classes" className="bg-[#f7f2e8] py-20 md:py-28">

      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <p className="text-green-600 text-xs uppercase tracking-widest">
            Academic Programs
          </p>

          <h2 className="text-3xl sm:text-4xl font-serif mt-4">
            Classes I to XII
          </h2>

          <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
            Our curriculum is designed to nurture curiosity, build strong
            academic foundations and prepare students for future challenges.
          </p>

        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {classes.map((c, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition duration-300"
            >
              <h3 className="text-2xl font-serif">{c.title}</h3>

              <p className="text-green-600 mt-1 text-sm">
                {c.range}
              </p>

              <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                {c.desc}
              </p>

              {/* Feature points */}
              <ul className="mt-6 space-y-2 text-sm text-gray-600">

                {c.points.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-green-600">•</span>
                    {p}
                  </li>
                ))}

              </ul>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}