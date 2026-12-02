import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router";

export default function Footer() {
  const navLinks = [{ name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Gallery", link: "/gallery" },
  { name: "Classes", link: "/classes" },
  { name: "Facilities", link: "/facilities" },
  { name: "Events", link: "/events" },
  { name: "Contact Us", link: "/contact" },
  ];
  return (
    <footer className="bg-[#fdfaf4] border-t border-green-100 pt-20 pb-10">

      <div className="max-w-7xl mx-auto px-6">

        {/* GRID */}
        <div className="grid md:grid-cols-4 gap-12">

          {/* SCHOOL INFO */}
          <div>
            <h3 className="text-2xl font-serif text-gray-800">
              Shree Swami Vivekanand Public School, Amgaon
            </h3>

            <p className="mt-4 text-sm text-gray-600 leading-relaxed">
              Empowering young minds with knowledge, values and confidence.
              Our mission is to nurture students with strong character,
              academic excellence and social responsibility.
            </p>
          </div>

          {/* QUICK LINKS */}
          {/* QUICK LINKS */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-5">Quick Links</h4>

            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-gray-600">
              {navLinks.map((item, index) => (
                <li key={index} className="hover:text-green-600">
                  <Link to={item.link} className="cursor-pointer">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-5">
              Contact
            </h4>

            <div className="space-y-4 text-sm text-gray-600">

              <div className="flex gap-3 items-start">
                <FaMapMarkerAlt className="text-green-600 mt-1 text-2xl" />
                <p>In front of mahakali petrol pump, Amgaon, Maharashtra, India - 441902</p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <FaPhoneAlt className="text-green-600" />
                  <div className="flex flex-wrap gap-2">
                    <a href="tel:+917249027622" className="hover:underline">+91 72490 27622</a>
                    <a href="tel:+919359945745" className="hover:underline">+91 93599 45745</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FaEnvelope className="text-green-600" />
                  <a href="mailto:ssvpsra@gmail.com" className="hover:underline">
                    ssvpsra@gmail.com
                  </a>
                </div>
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
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d614.8927143618105!2d80.3656222301034!3d21.371432557534284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2bba1df069e467%3A0xb9526e1fb0db78de!2sSwami%20Vivekanand%20Public%20School%20Amgaon!5e1!3m2!1sen!2sus!4v1773569322419!5m2!1sen!2sus"
                width="100%"
                height="180"
                loading="lazy"
                className="border-0"
              >

              </iframe>

            </div>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-green-100 mt-16 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Shree Swami Vivekanand Public School. All Rights Reserved.
         <div>Developed By <strong className="text-green-600">Chandram Softwares & Services, Amgaon</strong> <span className="underline" ><a href="tel:+919764391739">+91 9764391739</a> </span></div>
        </div>

      </div>

    </footer>
  );
}