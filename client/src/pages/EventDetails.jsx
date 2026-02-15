import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function EventDetails() {
  const { id } = useParams();  // Get event ID from URL parameters
  const navigate = useNavigate(); // For navigation after actions
  const { user } = useContext(AuthContext); // Get user info from AuthContext
  const [event, setEvent] = useState(null); // State to hold event details
  const [isRegistered, setIsRegistered] = useState(false);// State to track if user is registered for the event
  const [loading, setLoading] = useState(true);// State for initial loading
  const [actionLoading, setActionLoading] = useState(false);// State for registration/cancellation actions
  const [message, setMessage] = useState("");// State for success/error messages

  const fetchEvent = async () => {// Function to fetch event details from the server
    try {
      const response = await axios.get(`http://localhost:5000/api/events/${id}`);
      setEvent(response.data);
    } catch (error) {
      setMessage("Failed to fetch event details");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const checkRegistration = async () => {// Function to check if the current user is registered for the event 
    if (!user || !user.token) return;

    try {
      const response = await axios.get(
        `http://localhost:5000/api/register/check/${id}`,
        {
          headers: { Authorization: `Bearer ${user.token}` }
        }
      );
      setIsRegistered(response.data.isRegistered);
    } catch (error) {
      console.error("Failed to check registration", error);
    }
  };

  useEffect(() => { // Fetch event details when component mounts or when ID changes
    fetchEvent();
  }, [id]);

  useEffect(() => {// Check registration status when event details are loaded and user is available
    if (event) {
      checkRegistration();
    }
  }, [event, user]);

  const handleRegister = async () => {// Function to handle event registration
    if (!user || !user.token) {
      setMessage("Please login to register for events");
      navigate("/login");
      return;
    }

    setActionLoading(true);// Set loading state for registration action
    try {
      const response = await axios.post(
        `http://localhost:5000/api/register/${id}`,
        {},
        {
          headers: { Authorization: `Bearer ${user.token}` }
        }
      );
      setMessage("Successfully registered for event!");
      setIsRegistered(true);
      fetchEvent();
    } catch (error) {
      setMessage(error.response?.data?.message || "Registration failed");
    } finally {
      setActionLoading(false);
    }
  };

  const handleCancel = async () => {// Function to handle cancellation of event registration
    if (!window.confirm("Are you sure you want to cancel your registration?")) {
      return;
    }

    setActionLoading(true);// Set loading state for cancellation action
    try {
      const response = await axios.delete(
        `http://localhost:5000/api/register/${id}`,
        {
          headers: { Authorization: `Bearer ${user.token}` }
        }
      );
      setMessage("Registration cancelled successfully");
      setIsRegistered(false);
      fetchEvent();
    } catch (error) {
      setMessage(error.response?.data?.message || "Cancellation failed");
    } finally {
      setActionLoading(false);
    }
  };

  const formatDate = (dateString) => {// Helper function to format date and time in a user-friendly way
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  if (loading) {// Show loading spinner while fetching event details
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!event) {// Show message if event is not found
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <p className="text-xl text-gray-600">Event not found</p>
      </div>
    );
  }

  const availableSeats = event.capacity - event.registeredUsers.length;// Calculate available seats based on event capacity and number of registered users
  const isFull = availableSeats <= 0;// Determine if the event is full based on available seats

  return (
    <div className="max-w-4xl mx-auto py-8">
      {/* Message Alert */}
      {message && (
        <div
          className={`mb-6 p-4 rounded-lg ${
            message.includes("Success") || message.includes("cancelled")
              ? "bg-green-100 border border-green-400 text-green-700"
              : "bg-blue-100 border border-blue-400 text-blue-700"
          }`}
        >
          {message}
        </div>
      )}

      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mb-6 text-blue-600 hover:text-blue-800 font-medium"
      >
        ← Back to Events
      </button>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header with Category Badge */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="inline-block bg-white text-blue-600 px-3 py-1 rounded-full text-sm font-bold mb-3">
                {event.category}
              </span>
              <h1 className="text-4xl font-bold mb-2">{event.title}</h1>
              <p className="flex items-center text-lg">
                <span className="mr-2">👤</span>
                Organized by <span className="font-semibold ml-1">{event.organizer}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
          {/* Left Column */}
          <div className="lg:col-span-2">
            {/* Event Details */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About Event</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{event.description}</p>
            </section>

            {/* Key Information */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Event Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-semibold">DATE & TIME</p>
                  <p className="text-lg text-gray-900 font-bold mt-1">
                    📅 {formatDate(event.date)}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600 font-semibold">LOCATION</p>
                  <p className="text-lg text-gray-900 font-bold mt-1">
                    📍 {event.location}
                  </p>
                </div>
              </div>
            </section>

            {/* Tags */}
            {event.tags && event.tags.length > 0 && (
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Topics</h2>
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Participants */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Participants</h2>
              <p className="text-gray-600 mb-4">
                {event.registeredUsers.length} person{event.registeredUsers.length !== 1 ? "s" : ""} registered for this event
              </p>
              {event.registeredUsers.length > 0 && (
                <div className="space-y-2">
                  {event.registeredUsers.slice(0, 5).map((participant, idx) => (
                    <div key={idx} className="flex items-center text-gray-700">
                      <span className="mr-2">👤</span>
                      {participant.name}
                    </div>
                  ))}
                  {event.registeredUsers.length > 5 && (
                    <p className="text-gray-600 font-medium pt-2">
                      ... and {event.registeredUsers.length - 5} more
                    </p>
                  )}
                </div>
              )}
            </section>
          </div>

          {/* Right Column - Registration Box */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6 sticky top-4">
              {/* Capacity Status */}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Availability</h3>
                <div className="bg-white p-4 rounded-lg border border-gray-300">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold text-gray-700">Available Seats</span>
                    <span
                      className={`text-xl font-bold ${
                        isFull ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      {availableSeats}/{event.capacity}
                    </span>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full transition-all ${
                        isFull ? "bg-red-500" : "bg-green-500"
                      }`}
                      style={{
                        width: `${((event.capacity - availableSeats) / event.capacity) * 100}%`
                      }}
                    ></div>
                  </div>
                  {isFull && (
                    <p className="text-sm text-red-600 font-semibold mt-2">Event is full</p>
                  )}
                </div>
              </div>

              {/* Registration Button */}
              <div className="mb-4">
                {user && user.token ? (
                  <>
                    {isRegistered ? (
                      <>
                        <button
                          onClick={handleCancel}
                          disabled={actionLoading}
                          className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-bold hover:bg-red-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                          {actionLoading ? "Processing..." : "Cancel Registration"}
                        </button>
                        <p className="text-sm text-green-600 font-semibold mt-2 text-center">
                          ✓ You are registered
                        </p>
                      </>
                    ) : (
                      <button
                        onClick={handleRegister}
                        disabled={actionLoading || isFull}
                        className={`w-full py-3 px-4 rounded-lg font-bold transition ${
                          isFull
                            ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                            : "bg-blue-600 text-white hover:bg-blue-700"
                        }`}
                      >
                        {actionLoading ? "Registering..." : "Register Now"}
                      </button>
                    )}
                  </>
                ) : (
                  <button
                    onClick={() => navigate("/login")}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-bold hover:bg-blue-700 transition"
                  >
                    Login to Register
                  </button>
                )}
              </div>

              {/* Summary Box */}
              <div className="bg-white p-4 rounded-lg border border-gray-300">
                <h4 className="font-bold text-gray-900 mb-3">Event Summary</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  <p>
                    <span className="font-semibold">Capacity:</span> {event.capacity}
                  </p>
                  <p>
                    <span className="font-semibold">Registered:</span>{" "}
                    {event.registeredUsers.length}
                  </p>
                  <p>
                    <span className="font-semibold">Available:</span> {availableSeats}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
