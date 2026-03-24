import React, { useState } from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const sendToWhatsApp = () => {
    if (!form.name || !form.phone || !form.message) {
      alert("Please fill all required fields");
      return;
    }

    const whatsappNumber = "919359945745";

    const text = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");

    setForm({
      name: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section className="py-24 bg-[#fdfaf4] px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-widest text-green-600 text-xs">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-serif mt-4">
            Contact <span className="text-green-600">Us</span>
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-6">
            If you have any questions regarding admissions, facilities, or
            school activities, feel free to contact us.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* LEFT CONTACT INFO */}
          <div className="space-y-6">

            {/* Address */}
            <div className="flex gap-5 p-6 bg-white rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition">

              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-lg">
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
            <div className="flex gap-5 p-6 bg-white rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition">

              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-lg">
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
            <div className="flex gap-5 p-6 bg-white rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition">

              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-lg">
                <FaWhatsapp />
              </div>

              <div>
                <h4 className="font-semibold text-lg text-gray-800">
                  WhatsApp
                </h4>

                <p className="text-gray-600 text-sm mt-1">
                  Send us a message directly on WhatsApp
                </p>
              </div>

            </div>

          </div>

          {/* CONTACT FORM */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-green-100 space-y-6">

            <input
              className="w-full border border-gray-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              placeholder="Your Name"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="w-full border border-gray-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              placeholder="Phone Number"
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <textarea
              className="w-full border border-gray-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              placeholder="Your Message"
              rows="4"
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />

            <button
              onClick={sendToWhatsApp}
              className="flex items-center cursor-pointer justify-center gap-3 bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-xl w-full font-semibold shadow-md"
            >
              <FaWhatsapp />
              Send Message
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}