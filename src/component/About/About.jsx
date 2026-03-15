import { useEffect } from "react";

export default function About({setVal}) {

  useEffect(()=>{
    setVal('About');
    window.scrollTo({ top: 0, behavior: "smooth" })
  },[setVal])

  return (
    <section
      className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[#fdfaf4]"
    >
      <div className="max-w-6xl mx-auto space-y-20">
        <div className="text-2xl md:text-5xl text-center">About <span className="text-green-600" >Us</span></div>
        {/* Quote + Story */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Quote */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-md relative">

            <span className="absolute text-6xl text-green-100 top-4 left-6 font-serif">
              "
            </span>

            <p className="italic text-gray-600 leading-relaxed text-lg relative z-10">
              Arise, Awake and stop not till the goal is reached.
              Education is the manifestation of perfection already in man.
            </p>

            <p className="mt-6 text-green-600 text-xs sm:text-sm uppercase tracking-widest">
              Swami Vivekananda
            </p>

          </div>

          {/* Story */}
          <div className="text-center md:text-left">

            <p className="uppercase tracking-widest text-green-600 text-xs">
              Our Story
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif mt-4 leading-tight">
              Nurturing Minds,
              <span className="text-green-600"> Building Character</span>
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed text-base sm:text-lg">
              From Class I through XII we combine academic rigour,
              moral grounding, physical wellness and cultural pride.
              Our aim is to nurture curious minds while building
              strong values and leadership qualities for the future. 
            </p>

          </div>
        </div>

        {/* Vision + Mission */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Vision */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-500">

            <div className="flex items-center gap-4 mb-4">

              <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full text-green-600 text-xl">
                👁
              </div>

              <h3 className="text-2xl font-serif text-gray-800">
                Our Vision
              </h3>

            </div>

            <p className="text-gray-600 leading-relaxed">
              To foster excellence, competence, truth, service, and virtue
              among students and inspire them to become responsible,
              compassionate citizens of society.
            </p>

          </div>

          {/* Mission */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-500">

            <div className="flex items-center gap-4 mb-6">

              <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full text-green-600 text-xl">
                🎯
              </div>

              <h3 className="text-2xl font-serif text-gray-800">
                Our Mission
              </h3>

            </div>

            <ul className="space-y-4 text-gray-600">

              <li className="flex gap-3">
                <span className="text-green-500">✓</span>
                Prepare students to face modern challenges with
                confidence and social responsibility.
              </li>

              <li className="flex gap-3">
                <span className="text-green-500">✓</span>
                Instill moral, ethical and spiritual values while
                understanding social and environmental realities.
              </li>

              <li className="flex gap-3">
                <span className="text-green-500">✓</span>
                Empower rural students through quality education
                and bridge the knowledge gap.
              </li>

              <li className="flex gap-3">
                <span className="text-green-500">✓</span>
                Support underprivileged students and contribute
                to improving rural communities.
              </li>

            </ul>

          </div>

        </div>

      </div>
    </section>
  );
}