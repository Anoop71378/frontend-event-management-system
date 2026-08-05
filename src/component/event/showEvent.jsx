import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

  useEffect(() => {
    const getAllEvents = async () => {
      try {
        setLoading(true);

        const res = await axios.get(`${API}/api/event/getAll`);

        setEvents(res.data.data);
        setError("");
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to fetch events"
        );
      } finally {
        setLoading(false);
      }
    };

    getAllEvents();
  }, [API]);

  // LOADING UI
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-xl font-semibold">Loading events...</h2>
      </div>
    );
  }


  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
  <div className="min-h-fit bg-gray-200">

    {/* Header */}
    <div className="w-full py-6 sm:py-8">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-800">
        All Events
      </h1>
    </div>

    {events.length === 0 ? (
      <p className="text-center text-gray-500 mt-10 text-base sm:text-lg">
        No events found
      </p>
    ) : (
      <div className="w-full px-3 sm:px-6 lg:px-10 pb-10 sm:pb-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">

          {events.map((event) => (
            <div
              key={event._id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden"
            >

              {/* IMAGE */}
              {event.thumbnailImage && (
                <img
                  src={`${API}${event.thumbnailImage}`}
                  alt={event.title}
                  className="w-full h-40 sm:h-44 md:h-48 object-cover"
                />
              )}

              <div className="p-4 sm:p-5 space-y-4">

                {/* TITLE */}
                <h2 className="text-lg sm:text-xl font-bold italic text-gray-800 break-words">
                  <span className="font-semibold mr-1">Title:</span>
                  {event.title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-1 text-sm">

                  
                  <div className="flex flex-col gap-2 sm:gap-3">

                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-gray-800 font-semibold">Category:</span>
                      <span className="text-gray-800">{event.category}</span>
                    </div>

                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-gray-800 font-semibold">Date:</span>
                      <span className="text-gray-800">
                        {new Date(event.eventDate).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-gray-800 font-semibold">City:</span>
                      <span className="text-gray-800">
                        {event.location?.city}
                      </span>
                    </div>

                  </div>

                
                  <div className="flex flex-col gap-2 sm:gap-3 sm:items-end">

                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-gray-800 font-semibold">Venue:</span>
                      <span className="text-gray-800">
                        {event.venue}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-gray-800 font-semibold">Time:</span>
                      <span className="text-gray-800">
                        {event.startTime} - {event.endTime}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="text-gray-800 font-semibold">Price:</span>
                      <span className="text-gray-800">
                        ₹{event.ticketPrice}
                      </span>
                    </div>

                  </div>

                </div>

                {/* ACTIONS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">

                  <Link
                    to={`/event/${event._id}`}
                    className="bg-blue-600 text-white hover:bg-blue-700 rounded-lg py-2 text-center font-medium transition text-sm sm:text-base"
                  >
                    View Details
                  </Link>

                  <Link
                    to={`/booking/${event._id}`}
                    className="bg-green-600 text-white hover:bg-green-700 rounded-lg py-2 text-center font-medium transition text-sm sm:text-base"
                  >
                    Book Now
                  </Link>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    )}
  </div>
);
}

export default Events;