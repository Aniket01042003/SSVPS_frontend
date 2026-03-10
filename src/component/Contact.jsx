import React, { useState } from "react";
import { FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const sendWhatsapp = () => {
    const text = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/91XXXXXXXXXX?text=${text}`);
  };

  return (
    <section className="py-24 bg-[#fdfaf4] px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-widest text-green-600 text-xs">
            Get In Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-serif mt-4">
            Contact Us
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* LEFT INFO */}
          <div className="space-y-8">

            <div className="flex gap-4 items-start">
              <div className="bg-green-100 text-green-600 p-3 rounded-lg">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 className="font-semibold text-lg">School Address</h4>
                <p className="text-gray-600">
                  Shree Swami Vivekanand Public School <br />
                  Your City, Your State, India
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-green-100 text-green-600 p-3 rounded-lg">
                <FaPhoneAlt />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Phone</h4>
                <p className="text-gray-600">+91 XXXXX XXXXX</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="bg-green-100 text-green-600 p-3 rounded-lg">
                <FaWhatsapp />
              </div>
              <div>
                <h4 className="font-semibold text-lg">WhatsApp</h4>
                <p className="text-gray-600">
                  Send us a message directly on WhatsApp
                </p>
              </div>
            </div>

          </div>

          {/* FORM */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-green-100 space-y-5">

            <input
              className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Your Name"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Phone Number"
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />

            <textarea
              className="w-full border border-gray-200 p-3 rounded-lg focus:outline-none focus:border-green-500"
              placeholder="Your Message"
              rows="4"
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />

            <button
              onClick={sendWhatsapp}
              className="bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-lg w-full font-semibold"
            >
              Send Message on WhatsApp
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}