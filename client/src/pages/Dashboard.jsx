import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState("all"); // all, upcoming, past

  const fetchRegistrations = async () => {// Function to fetch user's event registrations from the server
    try {
      const response = await axios.get("http://localhost:5000/api/register/my", {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setRegistrations(response.data || []);
    } catch (error) {
      console.error("Failed to fetch registrations", error);
      setMessage("Failed to load your registrations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {// Fetch registrations when the component mounts and when the user changes
    if (user && user.token) {
      fetchRegistrations();
    }
  }, [user]);

  const handleCancel = async (eventId) => {
    if (!window.confirm("Are you sure you want to cancel this registration?")) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/register/${eventId}`,
        {
          headers: { Authorization: `Bearer ${user.token}` }
        }
      );
      setMessage("Registration cancelled successfully");
      setRegistrations(
        registrations.filter((reg) => reg.eventId._id !== eventId)
      );
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to cancel registration");
    }
  };

  const formatDate = (dateString) => {// Helper function to format date and time in a user-friendly way
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const isUpcommingEvent = (eventDate) => {
    return new Date(eventDate) > new Date();
  };

  const upcomingEvents = registrations.filter((reg) =>
    isUpcommingEvent(reg.eventId.date)
  );
  const pastEvents = registrations.filter(
    (reg) => !isUpcommingEvent(reg.eventId.date)
  );

  const displayedEvents =
    filter === "upcoming"
      ? upcomingEvents
      : filter === "past"
      ? pastEvents
      : registrations;

  return (
    <div className="max-w-6xl mx-auto py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">My Dashboard</h1>
        <p className="text-gray-600">
          Welcome, <span className="font-semibold">{user?.name}</span>! Here's your event
          registration summary.
        </p>
      </div>

      {/* Message Alert */}
      {message && (
        <div
          className={`mb-6 p-4 rounded-lg border ${
            message.includes("successfully")
              ? "bg-green-100 border-green-400 text-green-700"
              : "bg-red-100 border-red-400 text-red-700"
          }`}
        >
          {message}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <p className="text-sm font-semibold opacity-90">Total Registrations</p>
          <p className="text-4xl font-bold mt-2">{registrations.length}</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
          <p className="text-sm font-semibold opacity-90">Upcoming Events</p>
          <p className="text-4xl font-bold mt-2">{upcomingEvents.length}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <p className="text-sm font-semibold opacity-90">Past Events</p>
          <p className="text-4xl font-bold mt-2">{pastEvents.length}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="flex gap-4">
          {["all", "upcoming", "past"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                filter === tab
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-800 hover:bg-gray-300"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} Events
            </button>
          ))}
        </div>
      </div>

      {/* Events List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading your events...</p>
          </div>
        ) : displayedEvents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Event Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Organizer
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Date & Time
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {displayedEvents.map((registration) => {
                  const event = registration.eventId;
                  const isUpcoming = isUpcommingEvent(event.date);

                  return (
                    <tr key={event._id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">{event.title}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          {event.description.substring(0, 50)}...
                        </p>
                      </td>
                      <td className="px-6 py-4 text-gray-700">{event.organizer}</td>
                      <td className="px-6 py-4 text-gray-700">
                        <div className="flex items-center">
                          <span>📅</span>
                          <span className="ml-2">{formatDate(event.date)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        <div className="flex items-center">
                          <span>📍</span>
                          <span className="ml-2">{event.location}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                          {event.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => navigate(`/event/${event._id}`)}
                            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm font-medium"
                          >
                            View Details
                          </button>
                          {isUpcoming && (
                            <button
                              onClick={() => handleCancel(event._id)}
                              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition text-sm font-medium"
                            >
                              Cancel
                            </button>
                          )}
                          {!isUpcoming && (
                            <span className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-sm font-medium">
                              Past Event
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center">
            <p className="text-gray-600 text-lg mb-4">
              {filter === "all"
                ? "No registrations yet. Browse and register for events!"
                : filter === "upcoming"
                ? "No upcoming events registered"
                : "No past events to show"}
            </p>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Browse Events
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
