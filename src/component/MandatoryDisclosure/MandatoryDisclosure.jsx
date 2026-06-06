import { useEffect, useState } from "react";
import {
  FaDownload,
  FaSchool,
  FaFileAlt,
  FaUserTie,
  FaBuilding,
  FaChartBar,
} from "react-icons/fa";
import { API_BASE_URL } from "../../Config/apiConfig.js";
import axios from "axios";

export default function MandatoryDisclosure({ setVal }) {
  const [doc, setDoc] = useState([]);
  const [result, setResult] = useState([]);
  useEffect(() => {
    setVal("Mandatory Disclosure");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [setVal]);

  useEffect(() => {
    const fetchPDFs = async () => {
      try {
        const [res1, res2] = await Promise.all([
          axios.get(`${API_BASE_URL}/pdfdoc/document`),
          axios.get(`${API_BASE_URL}/pdfdoc/result`)
        ]);
        setDoc(res1.data);
        setResult(res2.data);

      } catch (err) {
        console.error("Error fetching PDFs:", err);
      }
    };
    fetchPDFs();
  }, []);

  const generalInfo = [
    { title: "Name of the School", value: "Shree Swami Vivekanand Public School Risama, Amgaon" },
    { title: "Affiliation Number", value: "1131005" },
    { title: "School Code", value: "30977" },
    { title: "Principal Name", value: "Mrs. Smriti Chapariya" },
    { title: "Complete Address", value: "In front of mahakali petrol pump, Amgaon, Maharashtra - 441902" },
    { title: "School Email", value: "ssvpsra@gmail.com" },
    { title: "Contact Number", value: "+91 7249027622, +91 9359945745" },
  ];

  // const documents = [
  //   { name: "CBSE Affiliation Certificate", file: "/docs/affiliation.pdf" },
  //   { name: "Trust / Society Registration", file: "/docs/trust.pdf" },
  //   { name: "No Objection Certificate (NOC)", file: "/docs/noc.pdf" },
  //   { name: "Recognition Certificate", file: "/docs/recognition.pdf" },
  //   { name: "Building Safety Certificate", file: "/docs/building.pdf" },
  //   { name: "Fire Safety Certificate", file: "/docs/fire.pdf" },
  //   { name: "Water, Health and Sanitation Certificate", file: "/docs/water.pdf" },
  // ];

  // const results = [
  //   { name: "Class X Result (Last 3 Years)", file: "/docs/class10.pdf" },
  //   { name: "Class XII Result (Last 3 Years)", file: "/docs/class12.pdf" },
  //   { name: "Academic Calendar", file: "/docs/calendar.pdf" },
  // ];

  const staff = [
    { name: "Principal", value: "1" },
    { name: "Total Teachers", value: "52" },
    { name: "Post Graduate Teachers (PGT)", value: "4" },
    { name: "Trained Graduate Teachers (TGT)", value: "12" },
    { name: "Physical Education Teachers (PET)", value: "1" },
    { name: "Primary Teachers (PRT)", value: "35" },
    { name: "Teacher Section Ratio", value: "1.5" },
    { name: "Details of Special Educator:", value: "-" },
    { name: "Details of Counsellor And Wellness Teacher:", value: "-" },
  ];

  const infrastructure = [
    { name: "Total Campus Area of the School (In SQ.MTR)", value: "9,000 sq. m." },
    { name: "No and Size of the Class Room(In SQ.MTR)", value: "55" },
    { name: "No and Size of Laboratories including Compurter Labs (In SQ.MTR):", value: "6, 70 SQ. MTR" },
    { name: "Internet Facility (Y/N):", value: "Yes" },
    { name: "Science Laboratories", value: "3" },
    { name: "Computer Laboratories", value: "1" },
    { name: "No of Girls Toilets:", value: "10" },
    { name: "No of Boys Toilets:", value: "8" },
    { name: "Library", value: "1 (5,000+ books)" },
    // { name: "Sports Facilities", value: "Football Ground, Basketball Court" },
    { name: "Other Facilities", value: "1 Music Room, 1 Auditorium, 1 Dance Room" },
  ];

  const Section = ({ icon, title, children }) => (
    <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-gray-100">
      <div className="flex items-center gap-4 mb-8">
        <div className="bg-linear-to-br from-green-500 to-green-700 text-white p-4 rounded-2xl text-xl shadow-md">
          {icon}
        </div>

        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">
          {title}
        </h2>
      </div>

      {children}
    </div>
  );

  const InfoCard = ({ title, value }) => (
    <div className="bg-gray-50 hover:bg-white transition border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="font-semibold text-gray-800 mt-1">{value}</p>
    </div>
  );

  const DownloadRow = (doc) => (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-200 py-4 px-4 hover:bg-white transition">

      <div className="flex items-center gap-3 text-gray-700">
        <FaFileAlt className="text-green-600" />
        <span className="font-medium">{doc.title}</span>
      </div>

      <a
        href={doc?.docUrl?.url}
        target="_blank"
        rel="noreferrer"
        download={doc?.title || "document.pdf"} // optional filename
        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm w-fit cursor-pointer"
      >
        <FaDownload />
        Download
      </a>

    </div>
  );

  return (
    <div className="bg-[#fdfaf4] min-h-screen">

      {/* HERO */}
      <div className="bg-linear-to-r from-green-700 to-green-500 text-white py-16 sm:py-20 px-6 text-center">

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          Mandatory Public Disclosure
        </h1>

        <p className="mt-4 text-green-100 max-w-2xl mx-auto text-sm sm:text-base">
          Information published in accordance with CBSE guidelines for
          transparency and public access.
        </p>

      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-6 py-14 space-y-14">

        {/* GENERAL INFO */}
        <Section icon={<FaSchool />} title="General Information">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {generalInfo.map((item, i) => (
              <InfoCard key={i} {...item} />
            ))}
          </div>

        </Section>

        {/* DOCUMENTS */}
        <Section icon={<FaFileAlt />} title="Documents & Information">

          <div className="bg-gray-50 rounded-xl border border-gray-200 divide-y">
            {doc.map((doc, i) => (
              <DownloadRow key={i} {...doc} />
            ))}
          </div>

        </Section>

        {/* RESULTS */}
        <Section icon={<FaChartBar />} title="Results & Academics">

          <div className="bg-gray-50 rounded-xl border border-gray-200 divide-y">
            {result.map((doc, i) => (
              <DownloadRow key={i} {...doc} />
            ))}
          </div>

        </Section>

        {/* INFRASTRUCTURE */}
        <Section icon={<FaBuilding />} title="School Infrastructure">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {infrastructure.map((item, i) => (
              <InfoCard key={i} title={item.name} value={item.value} />
            ))}
          </div>

        </Section>

        {/* STAFF */}
        <Section icon={<FaUserTie />} title="Staff Information">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {staff.map((item, i) => (
              <InfoCard key={i} title={item.name} value={item.value} />
            ))}
          </div>

        </Section>


      </div>

    </div>
  );
}