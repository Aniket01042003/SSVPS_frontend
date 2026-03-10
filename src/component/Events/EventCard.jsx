import { Link } from "react-router";


export default function EventCard({ event }) {
  return (
    <Link to={`/events/${event.id}`}>

      <div className="group bg-white rounded-2xl overflow-hidden shadow-sm 
      border border-green-100 hover:shadow-xl transition duration-300">

        <div className="h-56 overflow-hidden">

          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover 
            group-hover:scale-110 transition duration-500"
          />

        </div>

        <div className="p-6">

          <p className="text-green-600 text-xs mb-2">
            {event.date}
          </p>

          <h3 className="text-lg font-semibold text-gray-800">
            {event.title}
          </h3>

        </div>

      </div>

    </Link>
  );
}