export default function Marquee() {

  const items = [
    "CBSE Affiliated",
    "Class I to XII",
    "Smart Classrooms",
    "Digital Library",
    "Science Laboratories",
    "Sports Complex"
  ]

  return (

    <div className="bg-green-500 overflow-hidden py-3">

      <div className="flex whitespace-nowrap w-max animate-marquee hover:[animation-play-state:paused]">

        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="px-6 sm:px-10 text-white text-[10px] sm:text-xs uppercase tracking-widest"
          >
            {item}
          </span>
        ))}

      </div>

    </div>

  )
}