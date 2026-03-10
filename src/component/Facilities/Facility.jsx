import { useEffect } from "react";
import {
    FaMusic,
    FaPalette,
    FaBook,
    FaGamepad,
    FaBus,
    FaUsers,
    FaTheaterMasks,
    FaLaptopCode,
    FaSchool,
    FaFlask,
    FaChalkboardTeacher,
    FaFutbol,
    FaHeartbeat,
} from "react-icons/fa";

export default function Facility({ setVal }) {

    useEffect(() => {
        setVal("Facilities");
        window.scrollTo({ top: 0, behavior: "smooth" })
    }, [setVal])


    const facilities = [
        {
            title: "Amphitheater / AV Room",
            icon: <FaTheaterMasks />,
            desc: "Audio visual learning, video conferencing and training sessions.",
        },
        {
            title: "Doll House for Toddlers",
            icon: <FaGamepad />,
            desc: "Interactive play area where children learn through storytelling.",
        },
        {
            title: "Toy Library",
            icon: <FaGamepad />,
            desc: "Students can borrow toys to explore creative learning.",
        },
        {
            title: "Well Ventilated Classrooms",
            icon: <FaSchool />,
            desc: "Spacious classrooms with natural light and fresh air.",
        },
        {
            title: "Dance / Music Room",
            icon: <FaMusic />,
            desc: "Fully equipped studio for music and dance training.",
        },
        {
            title: "Art & Craft Room",
            icon: <FaPalette />,
            desc: "Creative studio for painting and craft exploration.",
        },
        {
            title: "Smart Classrooms & Laboratory",
            icon: <FaChalkboardTeacher />,
            desc: "Digital smart boards, multimedia tools & Well equipped PCB labs for interactive & practical learning.",
        }, {
            title: "Sports Ground",
            icon: <FaFutbol />,
            desc: "Large playground for cricket, football, athletics and outdoor sports.",
        }, {
            title: "Medical / First Aid Room",
            icon: <FaHeartbeat />,
            desc: "First aid and medical assistance available for student safety.",
        },
        {
            title: "Library / Cybrary",
            icon: <FaBook />,
            desc: "Books, journals and digital learning resources.",
        },
        {
            title: "Computer Laboratory",
            icon: <FaLaptopCode />,
            desc: "Modern computer lab with advanced learning tools.",
        },
        {
            title: "Transport Facility",
            icon: <FaBus />,
            desc: "Safe transportation with planned routes and trained staff.",
        },
    ];

    const activities = [
        "Music & Dance",
        "Literary Activities",
        "Dramatics",
        "Quiz Competitions",
        "Art & Craft",
        "Indoor Games – TT, Badminton, Chess",
        "Outdoor Sports – Cricket, Football, Basketball",
    ];

    return (
        <section id="facilities" className="py-24 bg-[#fdfaf4] px-6">

            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-20">
                    <p className="uppercase tracking-widest text-green-600 text-xs">
                        Campus Life
                    </p>

                    <h2 className="text-4xl md:text-5xl font-serif mt-4">
                        Activities & <span className="text-green-600">Facilities</span>
                    </h2>

                    <p className="text-gray-600 max-w-2xl mx-auto mt-6">
                        Our school provides modern infrastructure and diverse activities
                        to support the academic, creative and physical development of students.
                    </p>
                </div>

                {/* FEATURED ACTIVITIES SECTION */}
                <div className="mb-24">

                    <div className="bg-white rounded-3xl shadow-lg border border-green-100 p-10 md:p-14">

                        <div className="grid md:grid-cols-2 gap-12 items-start">

                            {/* LEFT CONTENT */}
                            <div>
                                <div className="flex items-center gap-4 mb-6">

                                    <div className="bg-green-100 text-green-600 p-3 rounded-xl text-xl">
                                        <FaUsers />
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-semibold text-gray-800">
                                        Co-Curricular Activities
                                    </h3>

                                </div>

                                <p className="text-gray-600 leading-relaxed max-w-xl">
                                    For the overall development of students, the school organizes
                                    various competitions and cultural programs that help students
                                    enhance creativity, communication skills, teamwork and leadership.
                                </p>

                                <div className="mt-8 w-16 h-1 bg-green-500 rounded"></div>
                            </div>
                            {/* ACTIVITIES GRID */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">

                                {activities.map((activity, i) => (
                                    <div
                                        key={i}
                                        className="flex items-start gap-3 bg-green-50 
            hover:bg-green-100 transition 
            rounded-xl px-4 py-3 sm:px-4 sm:py-4 
            text-sm sm:text-base font-medium text-gray-700"
                                    >

                                        <span className="min-w-8 h-8 flex items-center justify-center
            rounded-lg bg-white shadow text-green-600 text-sm">
                                            ✓
                                        </span>

                                        <span className="leading-snug">
                                            {activity}
                                        </span>

                                    </div>
                                ))}

                            </div>
                        </div>

                    </div>

                </div>

                {/* FACILITIES GRID */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {facilities.map((item, i) => (
                        <div
                            key={i}
                            className="group bg-white p-8 rounded-2xl border border-green-100
              hover:border-green-300 hover:-translate-y-2 transition duration-300
              shadow-sm hover:shadow-xl"
                        >

                            <div className="w-12 h-12 flex items-center justify-center
              rounded-full bg-green-100 text-green-600 text-xl mb-5
              group-hover:scale-110 transition">
                                {item.icon}
                            </div>

                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                {item.title}
                            </h3>

                            <p className="text-gray-600 text-sm leading-relaxed">
                                {item.desc}
                            </p>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}
