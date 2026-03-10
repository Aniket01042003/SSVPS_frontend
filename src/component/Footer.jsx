import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#fdfaf4] border-t border-green-100 pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-6">

        {/* GRID */}
        <div className="grid md:grid-cols-4 gap-12">

          {/* SCHOOL INFO */}
          <div>
            <h3 className="text-2xl font-serif text-gray-800">
              Shree Swami Vivekanand Public School
            </h3>

            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
              Empowering young minds with knowledge, values and confidence.
              Our mission is to nurture students with strong character,
              academic excellence and social responsibility.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-5">
              Quick Links
            </h4>

            <ul className="space-y-3 text-sm text-gray-600">
              <li className="hover:text-green-600 cursor-pointer">Home</li>
              <li className="hover:text-green-600 cursor-pointer">About</li>
              <li className="hover:text-green-600 cursor-pointer">Facilities</li>
              <li className="hover:text-green-600 cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-5">
              Contact
            </h4>

            <div className="space-y-4 text-sm text-gray-600">

              <div className="flex gap-3 items-start">
                <FaMapMarkerAlt className="text-green-600 mt-1" />
                <p>Amgaon, Maharashtra, India</p>
              </div>

              <div className="flex gap-3 items-center">
                <FaPhoneAlt className="text-green-600" />
                <p>+91 XXXXX XXXXX</p>
              </div>

              <div className="flex gap-3 items-center">
                <FaEnvelope className="text-green-600" />
                <p>info@vivekanandschool.com</p>
              </div>

            </div>
          </div>

          {/* MAP */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-5">
              Our Location
            </h4>

            <div className="rounded-xl overflow-hidden border border-green-100 shadow-sm">

              <iframe
                title="School Location"
                src="https://www.google.com/maps?q=amgaon%20maharashtra&output=embed"
                width="100%"
                height="180"
                loading="lazy"
                className="border-0"
              ></iframe>

            </div>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-green-100 mt-16 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Shree Swami Vivekanand Public School. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}