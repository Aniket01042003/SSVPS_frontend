import React, { useEffect, useState } from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

export default function ContactTab({ setVal }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    setVal("Contact Us");
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [setVal])

  const sendToWhatsApp = () => {
    if (!form.name || !form.phone || !form.message) {
      alert("Please fill all required fields");
      return;
    }

    const whatsappNumber = "919359945745";

    const text = `
New Contact Enquiry
-------------------
Name: ${form.name}
Contact: ${form.phone}

Message:
${form.message}
`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");

    setForm({
      name: "",
      phone: "",
      message: "",
    });
  };
  return (
    <section className="py-24 bg-linear-to-b from-[#fdfaf4] to-white px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">
          <p className="uppercase tracking-widest text-green-600 text-xs font-semibold">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-serif mt-4 text-gray-800">
            Contact <span className="text-green-600" >Us</span>
          </h2>

          <div className="w-16 h-1 bg-green-500 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-start">

          {/* LEFT INFO */}

          <div className="space-y-6">

            {/* Address */}

            <div className="flex gap-5 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition">

              <div className="bg-green-100 text-green-600 p-4 rounded-xl text-lg">
                <FaMapMarkerAlt />
              </div>

              <div>
                <h4 className="font-semibold text-lg text-gray-800">
                  School Address
                </h4>

                <p className="text-gray-600 text-sm mt-1">
                  Shree Swami Vivekanand Public School <br />
                  In front of mahakali petrol pump, Amgaon, Maharashtra - 441902
                </p>
              </div>

            </div>

            {/* Phone */}

            <div className="flex gap-5 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition">

              <div className="bg-green-100 text-green-600 p-4 rounded-xl text-lg">
                <FaPhoneAlt />
              </div>

              <div>
                <h4 className="font-semibold text-lg text-gray-800">
                  Phone
                </h4>

                <p className="text-gray-600 text-sm mt-1">
                  +91 7249027622, +91 9359945745
                </p>
              </div>

            </div>

            {/* WhatsApp */}

            <div className="flex gap-5 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition">

              <div className="bg-green-100 text-green-600 p-4 rounded-xl text-lg">
                <FaWhatsapp />
              </div>

              <div>
                <h4 className="font-semibold text-lg text-gray-800">
                  WhatsApp
                </h4>

                <p className="text-gray-600 text-sm mt-1">
                  Send us a quick message directly on WhatsApp.
                </p>
              </div>

            </div>

          </div>

          {/* FORM */}

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 space-y-5">

            <h3 className="text-xl font-semibold text-gray-800">
              Send a Message
            </h3>

            <input
              className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-200 transition"
              placeholder="Your Name"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-200 transition"
              placeholder="Phone Number"
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <textarea
              rows="4"
              className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-200 transition"
              placeholder="Your Message"
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />

            <button
              onClick={sendToWhatsApp}
              className="flex items-center cursor-pointer justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg w-full font-semibold transition transform hover:scale-[1.02]"
            >
              <FaWhatsapp />
              Send Message on WhatsApp
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}