import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const availableSeats = event.capacity - event.registeredUsers.length;
  const isFull = availableSeats <= 0;

  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-2xl transition transform hover:scale-105 h-full flex flex-col">
      {/* Category Badge */}
      <div className="relative">
        <div className="px-4 pt-4">
          <span className="inline-block bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {event.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h2 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {event.title}
        </h2>

        {/* Organizer */}
        <p className="text-sm text-gray-600 mb-3">
          <span className="font-semibold">By:</span> {event.organizer}
        </p>

        {/* Description */}
        <p className="text-gray-700 text-sm mb-3 line-clamp-2">
          {event.description}
        </p>

        {/* Location */}
        <p className="text-sm text-gray-600 mb-2 flex items-center">
          <span className="font-semibold mr-2">📍</span>
          {event.location}
        </p>

        {/* Date & Time */}
        <p className="text-sm text-gray-600 mb-3 flex items-center">
          <span className="font-semibold mr-2">📅</span>
          {formatDate(event.date)}
        </p>

        {/* Tags */}
        {event.tags && event.tags.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-1">
            {event.tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="text-xs bg-gray-200 text-gray-800 px-2 py-1 rounded">
                #{tag}
              </span>
            ))}
            {event.tags.length > 3 && (
              <span className="text-xs text-gray-600">+{event.tags.length - 3} more</span>
            )}
          </div>
        )}

        {/* Capacity Status */}
        <div className="mb-4 p-3 bg-gray-100 rounded">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">Availability</span>
            <span className={`text-sm font-bold ${isFull ? "text-red-600" : "text-green-600"}`}>
              {availableSeats}/{event.capacity} seats
            </span>
          </div>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${isFull ? "bg-red-500" : "bg-green-500"}`}
              style={{ width: `${((event.capacity - availableSeats) / event.capacity) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* View Details Button */}
        <Link
          to={`/event/${event._id}`}
          className={`mt-auto py-2 px-4 rounded-lg font-semibold text-center transition ${
            isFull
              ? "bg-gray-400 text-gray-700 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {isFull ? "Event Full" : "View Details"}
        </Link>
      </div>
    </div>
  );
}
