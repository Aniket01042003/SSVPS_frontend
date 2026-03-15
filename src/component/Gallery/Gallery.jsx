import React, { useEffect, useState } from "react";

const galleryData = [
  {
    title: "Infrastructure",
    images: ["/image19.png", "/image2.png"],
  },
  {
    title: "Central Computer Lab",
    images: ["/image3.png", "/image4.png"],
  },
  {
    title: "Library",
    images: ["/image.png", "/image7.png"],
  },
  {
    title: "Science Lab",
    images: ["/image8.png", "/image9.png"],
  },
  {
    title: "Art Room",
    images: ["/image10.png", "/image20.png"],
  },
  {
    title: "Auditorium Hall",
    images: ["/image21.png", "/image11.png"],
  },
  {
    title: "Music Hall",
    images: ["/image14.png", "/image13.png"],
  },
  {
    title: "Indoor Game",
    images: ["/image16.png", "/image15.png"],
  },
  {
    title: "Dance Hall",
    images: ["/image17.png", "/image18.png"],
  },
];

export default function Gallery({setVal}) {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(()=>{
    setVal("Gallery");
    window.scrollTo({ top: 0, behavior: "smooth" })
  },[setVal])

  return (
    <div className="bg-[#fdfaf4] py-12 pt-24 px-4 md:px-10">

      {/* Title */}
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
        <span className="text-green-600">Our</span> Gallery
      </h2>

      <div className="space-y-10">

        {galleryData.map((section, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden transition hover:shadow-xl"
          >

            {/* Section Title */}
            <div className="px-6 py-3 text-green-600 font-semibold text-lg">
              {section.title}
            </div>

            {/* Images */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3">

              {section.images.map((img, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-lg cursor-pointer group"
                  onClick={() => setSelectedImage(img)}
                >
                  <img
                    src={img}
                    alt={section.title}
                    className="w-full h-56 sm:h-64 md:h-72 object-cover transform transition duration-500 group-hover:scale-110"
                  />
                </div>
              ))}

            </div>
          </div>
        ))}

      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img
            src={selectedImage}
            alt="Preview"
            className="max-h-[90vh] max-w-[95vw] rounded-lg shadow-xl"
          />

          {/* Close Button */}
          <button
            className="absolute top-5 right-5 text-white text-3xl font-bold"
            onClick={() => setSelectedImage(null)}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}