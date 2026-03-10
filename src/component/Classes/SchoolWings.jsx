import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const wings = [
  {
    title: "PRE-PRIMARY WING",
    content: [
      "At our pre-primary wing we believe that care and education are equally important in the experience which we offer children.",
      "The routines and activities that make up the day in pre-school are provided in ways that:",
      "> Help each child to feel that she/he is a valued member of the school",
      "> Ensure the safety of each child",
      "> Help children gain social experience of being part of a group",
      "> Provide opportunities to learn at their own stage of development",
      "We believe that every child is unique and should be given the opportunity to reach their full potential.",
      "> Work closely with parents in partnership",
      "> Provide high quality care and education",
      "> Help children learn through play",
      "> Add to the life and well-being of our community",
      "> Help children become independent and ready for school",
      "To achieve this we provide:",
      "> Safe and stimulating environment",
      "> Specially tailored curriculum",
      "> Individual attention with proper teacher-student ratio",
      "> Opportunities to learn, play and interact",
      "Children's learning is tracked through ongoing observational assessment to ensure every child progresses at the appropriate level."
    ]
  },

  {
    title: "PRIMARY WING",
    content: [
      "In the Primary Section (Class I – V) we place the child at the center of learning.",
      "We focus on developing resourcefulness, resilience and cooperation.",
      "Students learn to connect different subjects and apply them to real life topics.",
      "Regular Parent–Teacher meetings keep parents updated about student progress.",
      "Awareness drives like Cleanliness, First Aid, Importance of Trees and Healthy Eating are conducted.",
      "Selected students are appointed as prefects to assist in maintaining discipline.",
      "Comprehensive Assessment includes:",
      "> Written Tests",
      "> Internal Assessments (Oral & Projects)",
      "> Subject Enrichment Activities",
      "> Half Yearly and Final Exams"
    ]
  },

  {
    title: "SECONDARY WING",
    content: [
      "In the Secondary Section (Class VI – X), students become confident individuals ready to explore the world.",
      "Holistic development of every child is our main focus.",
      "We follow the CBSE curriculum, one of the most recognized educational systems.",
      "Students are guided to achieve their academic goals through proper counseling.",
      "Co-curricular activities, sports and games are an integral part of our program.",
      "Our teachers guide students through the important stage of adolescence.",
      "We aim to develop intellectually strong citizens who contribute positively to society."
    ]
  }
];

export default function SchoolWings() {
  const [open, setOpen] = useState(null);

  return (
    <section className="py-20 bg-linear-to-b from-[#fdfaf4] to-white">
      
      <div className="max-w-6xl mx-auto px-6">

        <p className="text-green-600 text-sm uppercase tracking-widest text-center font-semibold">
          School Structure
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-center mt-3 text-gray-800">
          Our Academic Wings
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto text-center mt-4">
          Our school is structured into three wings that nurture children at
          different stages of learning and development.
        </p>

        <div className="mt-12 space-y-5">

          {wings.map((wing, i) => {
            const isOpen = open === i;

            return (
              <div
                key={i}
                className="bg-white rounded-xl border border-gray-100 shadow-md hover:shadow-lg transition"
              >

                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex justify-between items-center p-6 text-left"
                >

                  <h3 className="text-lg md:text-xl font-semibold text-gray-800">
                    {wing.title}
                  </h3>

                  <FaChevronDown
                    className={`text-green-600 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />

                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">

                    <div className="px-6 pb-6 text-gray-600 text-sm md:text-base leading-relaxed space-y-3">

                      {wing.content.map((line, idx) =>
                        line.startsWith(">") ? (
                          <li key={idx} className="ml-4 list-disc">
                            {line.replace(">", "").trim()}
                          </li>
                        ) : (
                          <p key={idx}>{line}</p>
                        )
                      )}

                    </div>

                  </div>
                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}