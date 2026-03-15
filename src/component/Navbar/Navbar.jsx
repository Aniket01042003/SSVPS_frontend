import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Link, useNavigate } from "react-router";

export default function Navbar({ val }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Gallery", link: "/gallery" },
    { name: "Classes", link: "/classes" },
    { name: "Facilities", link: "/facilities" },
    { name: "Events", link: "/events" },
    { name: "Contact Us", link: "/contact" },
  ];

  // close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#fdfaf4]/95 backdrop-blur border-b border-green-100">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top Bar */}
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer min-w-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-sm sm:text-base shrink-0">
              स्व
            </div>

            <div className="leading-tight truncate">
              <p className="font-serif text-sm sm:text-base lg:text-lg truncate">
                Swami Vivekananda School
              </p>

              <p className="hidden sm:block text-[10px] tracking-widest uppercase text-gray-500">
                Est. 2017 · Class I – XII
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-5 xl:gap-6 text-xs uppercase tracking-widest">

            {navLinks.map((item) => (
              <li key={item.name} className="relative">
                <Link
                  to={item.link}
                  className={`transition-colors duration-300 pb-1 whitespace-nowrap
                  ${
                    val === item.name
                      ? "text-green-600"
                      : "text-gray-700 hover:text-green-600"
                  }`}
                >
                  {item.name}
                </Link>

                {val === item.name && (
                  <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-green-600 rounded"></span>
                )}
              </li>
            ))}

            <li>
              <Link
                to="/mandatory-disclosure"
                className={`bg-green-500 text-white px-4 py-2 min-w-fit whitespace-nowrap rounded-full text-xs
                ${
                  val === "Mandatory Disclosure"
                    ? "bg-green-600"
                    : "hover:bg-green-600"
                } transition`}
              >
                Mandatory Disclosure
              </Link>
            </li>
          </ul>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-3xl text-gray-700"
          >
            {open ? <HiX /> : <HiMenu />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-500 overflow-hidden ${
          open ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-6 py-8 bg-[#fdfaf4] text-sm uppercase tracking-widest border-t">

          {navLinks.map((item) => (
            <li key={item.name}>
              <Link
                to={item.link}
                onClick={() => setOpen(false)}
                className={`block py-1 ${
                  val === item.name
                    ? "text-green-600 font-semibold"
                    : "text-gray-700 hover:text-green-600"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}

          <li>
            <Link
              to="/mandatory-disclosure"
              className={`bg-green-500 text-white px-6 py-2 rounded-full
              ${
                val === "Mandatory Disclosure"
                  ? "bg-green-600"
                  : "hover:bg-green-600"
              } transition`}
              onClick={() => setOpen(false)}
            >
              Mandatory Disclosure
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  );
}