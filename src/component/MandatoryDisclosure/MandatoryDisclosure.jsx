import { useEffect } from "react";
import {
  FaDownload,
  FaSchool,
  FaFileAlt,
  FaUserTie,
  FaBuilding,
  FaChartBar,
} from "react-icons/fa";

export default function MandatoryDisclosure({ setVal }) {
  useEffect(() => {
    setVal("Mandatory Disclosure");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [setVal]);

  const generalInfo = [
    { title: "Name of the School", value: "Swami Vivekananda School" },
    { title: "Affiliation Number", value: "1234567" },
    { title: "School Code", value: "65432" },
    { title: "Complete Address", value: "Amgaon, Maharashtra, India" },
    { title: "Principal Name", value: "Dr. ABC XYZ" },
    { title: "School Email", value: "school@email.com" },
    { title: "Contact Number", value: "+91 9876543210" },
  ];

  const documents = [
    { name: "CBSE Affiliation Certificate", file: "/docs/affiliation.pdf" },
    { name: "Trust / Society Registration", file: "/docs/trust.pdf" },
    { name: "No Objection Certificate (NOC)", file: "/docs/noc.pdf" },
    { name: "Recognition Certificate", file: "/docs/recognition.pdf" },
    { name: "Building Safety Certificate", file: "/docs/building.pdf" },
    { name: "Fire Safety Certificate", file: "/docs/fire.pdf" },
    { name: "Water, Health and Sanitation Certificate", file: "/docs/water.pdf" },
  ];

  const results = [
    { name: "Class X Result (Last 3 Years)", file: "/docs/class10.pdf" },
    { name: "Class XII Result (Last 3 Years)", file: "/docs/class12.pdf" },
    { name: "Academic Calendar", file: "/docs/calendar.pdf" },
  ];

  const staff = [
    { name: "Principal", value: "1" },
    { name: "Total Teachers", value: "35" },
    { name: "PGT", value: "10" },
    { name: "TGT", value: "12" },
    { name: "PRT", value: "13" },
  ];

  const infrastructure = [
    { name: "Total Campus Area", value: "3 Acres" },
    { name: "No. of Classrooms", value: "40" },
    { name: "Science Laboratories", value: "3" },
    { name: "Computer Labs", value: "2" },
    { name: "Library", value: "1 (5000+ Books)" },
    { name: "Sports Facilities", value: "Football Ground, Basketball Court" },
  ];

  const Section = ({ icon, title, children }) => (
    <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-gray-100">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
        <div className="bg-linear-to-br from-green-500 to-green-700 text-white p-4 rounded-2xl text-2xl sm:text-xl shadow-md">
          {icon}
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">{title}</h2>
      </div>
      {children}
    </div>
  );

  const InfoCard = ({ title, value }) => (
    <div className="bg-gray-50 hover:bg-white transition border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md wrap-break-word">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="font-semibold text-gray-800 mt-1">{value}</p>
    </div>
  );

  const DownloadCard = ({ name, file }) => (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gray-50 hover:bg-white border border-gray-100 rounded-xl p-4 sm:p-5 shadow-sm hover:shadow-md w-full sm:w-[48%] md:w-[31%] wrap-break-word">
      <span className="font-medium text-gray-700 wrap-break-word">{name}</span>
      <a
        href={file}
        download
        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition mt-3 sm:mt-0 w-full sm:w-auto justify-center"
      >
        <FaDownload />
        Download
      </a>
    </div>
  );

  return (
    <div className="bg-[#fdfaf4] min-h-screen">
      {/* HERO */}
      <div className="bg-linear-to-r from-green-700 to-green-500 text-white py-16 sm:py-20 px-4 sm:px-10 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
          Mandatory Public Disclosure
        </h1>
        <p className="mt-4 text-green-100 max-w-full sm:max-w-xl md:max-w-2xl mx-auto text-sm sm:text-base md:text-lg">
          Information published in accordance with CBSE guidelines for transparency and public access.
        </p>
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-4 sm:px-10 md:px-16 py-12 sm:py-16 md:py-20 space-y-12 sm:space-y-16">
        {/* GENERAL INFO */}
        <Section icon={<FaSchool />} title="General Information">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {generalInfo.map((item, i) => (
              <InfoCard key={i} {...item} />
            ))}
          </div>
        </Section>

        {/* DOCUMENTS */}
        <Section icon={<FaFileAlt />} title="Documents & Information">
          <div className="flex flex-wrap gap-4">
            {documents.map((doc, i) => (
              <DownloadCard key={i} {...doc} />
            ))}
          </div>
        </Section>

        {/* RESULTS */}
        <Section icon={<FaChartBar />} title="Results & Academics">
          <div className="flex flex-wrap gap-4">
            {results.map((doc, i) => (
              <DownloadCard key={i} {...doc} />
            ))}
          </div>
        </Section>

        {/* STAFF */}
        <Section icon={<FaUserTie />} title="Staff Information">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {staff.map((item, i) => (
              <InfoCard key={i} title={item.name} value={item.value} />
            ))}
          </div>
        </Section>

        {/* INFRASTRUCTURE */}
        <Section icon={<FaBuilding />} title="School Infrastructure">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {infrastructure.map((item, i) => (
              <InfoCard key={i} title={item.name} value={item.value} />
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}