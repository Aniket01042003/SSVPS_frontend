import { useEffect } from "react";
import SchoolWings from "./SchoolWings";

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

const wings = [
  {
    title: "PRE-PRIMARY WING",
    content: [
      "At our pre-primary wing we believe wing we believe that care and education are equally important in the experience which we offer children.",

      "The routines and activities that make up the day in pre-school are provided in ways that:",

      "> Help each child to fell that she/he is a valued member of the school:",
      "> endure the safety of each child:",
      "> Help children to gain from the social experience of being part of a group and",
      "> Provide children with opportunities to learn and help allowing them to progress at their own particular stage of development.",

      "We believe that every child in our care is unique, an individual and as auch all of them should be given every opportunity to reach full potential by allowing them to progress at their own particular stage of development.",

      "> To work closely with parents/cares in partnership to meet the needs of each child and support them when when any difficulties arise.",
      "> To provide high quality care and education for all the children at our school.",
      "> To work in partnership with parents to help children to learn through play and develop fully mentally, physically and socially.",
      "> To add to the life and well-being of our local community.",
      "> To offer young children the opportunity to make friend and become independent, ready for their for big step into school.",

      "To do this we will provide:",

      "> A safe and stimulating environment and a happy, friendly and caring atmosphere.",
      "> A specially tailored curriculum leading to approved learning outcomes.",
      "> Individual care and attention made possible by a high ration of adults to children.",
      "> Your child the chance to join with other children to live, play, involved in the education of your child and the activities of the group.",

      "Children's learning is tracked used on-going observational assessment and planned for around their individual interests and needs. Consequently, we can ensure that every child is progressing at their appropriate level and that no child gets left behind."
    ]
  },

  {
    title: "PRIMARY WING",
    content: [
      "Gradually after children grow and enter the primary section, (Class I - V) over aim to put the children at the center of their own place great emphasis on nurturing skills and attitudes such as resourcefulness, resilience and co-operation.",

      "We enable them to make links between the individual subjects and apply them to topics.",

      "We have designed our primary wing a special force on every child's needs.",

      "Update of student performance is done though Parent-Teacher meetings that are held during the year.",

      "Several awareness drivers viz. Cleanliness, First Aid, importance of Plants and Trees, Eating Healthy Food etc., are held from time to time.",

      "Selected students are formally invested as prefects and assist in the maintenance of discipline and smooth functioning of the school.",

      "There will be a Comprehensive Assessment process of Classes I - V This will include:",

      "1. Written Tests.",
      "2. Internal Assessments (Oral & Project Based).",
      "3. Assessment on the basis of Subject Enrichment Activities.",
      "4. A formal examination held twice a year i.e. Half Yearly and Final Exam"
    ]
  },

  {
    title: "SECONDARY WING",
    content: [
      "When a child reaches the middle school/secondary wing (VI - X) after successfully graduating from the primary school, he/she becomes a confident individual with a perfect understanding of the present world.",

      "Here, the holistic development of the child is our prime concern.",

      "We follow the CBSE curriculum which is one of the best global educational systems.",

      "The school will make them focus on their curricular goals and also help them to choose their path of success through rigorous counseling and guidance.",

      "Co-curricular activities, sports and games are an integral part of our curriculum with expert and coaches giving proper guidance to students.",

      "We, at Shree Swami Vivekanand Public School understand that this is the age when a child goes through invariable physical changes.",

      "The stage of adolescence is well understand by our faculties and they are particular about helping the child find his / her own identity and develop them as an intellectually sound citizen of India contributing his / her bit for the country and the world as a whole."
    ]
  }
];

export default function ClassesTab({ setVal }) {

  useEffect(() => {
    setVal('Classes');
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [setVal])

  return (

    <div className="bg-[#fdfaf4]">

      {/* HERO */}
      <section className="py-24 text-center px-6">

        <p className="text-green-600 text-xs uppercase tracking-widest">
          Academics
        </p>

        <h1 className="text-4xl md:text-5xl font-serif mt-4">
          Classes & <span className="text-green-600">Academic </span>Programs
        </h1>

        <p className="max-w-2xl mx-auto mt-6 text-gray-600">
          At Shree Swami Vivekanand Public School we provide a well-structured
          academic journey from primary to senior secondary levels, focusing
          on holistic development and academic excellence.
        </p>

      </section>

      {/* CLASSES SECTION */}
      <section className="py-16">

        <div className="max-w-6xl mx-auto px-6">

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {classes.map((c, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition"
              >

                <h3 className="text-2xl font-serif">
                  {c.title}
                </h3>

                <p className="text-green-600 mt-1 text-sm">
                  {c.range}
                </p>

                <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                  {c.desc}
                </p>

                <ul className="mt-6 space-y-2 text-sm text-gray-600">

                  {c.points.map((p, idx) => (
                    <li key={idx} className="flex gap-2">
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

      {/* LEARNING APPROACH */}
      <section className="py-24 bg-[#f7f2e8]">

        <div className="max-w-6xl mx-auto px-6 text-center">

          <p className="text-green-600 text-xs uppercase tracking-widest">
            Our Method
          </p>

          <h2 className="text-3xl md:text-4xl font-serif mt-4">
            Our Learning Approach
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto mt-6">
            We focus on experiential learning, critical thinking and
            creativity. Our classrooms combine traditional values with
            modern teaching methods to help students grow academically,
            socially and emotionally.
          </p>

          <div className="grid md:grid-cols-3 gap-10 mt-16 text-left">

            <div>
              <h3 className="font-semibold text-lg">
                Activity Based Learning
              </h3>

              <p className="text-gray-600 mt-3 text-sm">
                Students actively participate in projects, experiments
                and discussions to understand concepts deeply.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Holistic Development
              </h3>

              <p className="text-gray-600 mt-3 text-sm">
                Equal emphasis is given to academics, sports, arts
                and cultural activities for overall growth.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg">
                Future Ready Skills
              </h3>

              <p className="text-gray-600 mt-3 text-sm">
                Technology, communication and leadership skills are
                integrated into everyday learning.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* SCHOOL WINGS FULL DETAILS */}
{/* 
      <section className="py-24 bg-[#fdfaf4]">

        <div className="max-w-5xl mx-auto px-6">

          <p className="text-green-600 text-xs uppercase tracking-widest text-center">
            School Wings
          </p>

          <h2 className="text-3xl md:text-4xl font-serif text-center mt-4">
            Academic Structure
          </h2>

          <div className="space-y-16 mt-16">

            {wings.map((wing, i) => (
              <div key={i} className="bg-white p-10 rounded-xl shadow">

                <h3 className="text-2xl font-serif mb-6">
                  {wing.title}
                </h3>

                <div className="space-y-3 text-gray-600 text-sm leading-relaxed">

                  {wing.content.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}

                </div>

              </div>
            ))}

          </div>

        </div>

      </section> */}

      <SchoolWings/>

    </div>

  );
}