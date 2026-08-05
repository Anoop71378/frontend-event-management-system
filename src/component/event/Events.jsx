import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";


function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
  useEffect(() => {
    fetchEvents();
  }, []);

  
  const fetchEvents = async () => {
    try {
      const res = await axios.get(`${API}/api/event/getAll`);
      setEvents(res.data.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  // ---------------- DELETE EVENT (FIXED TOKEN) ----------------
const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Are you sure you want to delete this event?");
  if (!confirmDelete) return;

  const token = localStorage.getItem("token");

  try {
    await axios.delete(`${API}/api/event/delete/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // update UI instantly
    setEvents((prev) => prev.filter((e) => e._id !== id));
  } catch (error) {
    console.log(error.response?.data || error.message);
  }
};

  // ---------------- EDIT EVENT ----------------
  const handleEdit = (id) => {
    navigate(`/edit-event/${id}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Loading events...
      </div>
    );
  }

 return (
  <div className="min-h-screen bg-gray-200">

    <div className="w-full py-6 sm:py-8 px-3 sm:px-6">
      <h1 className="text-xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-800">
        All Events
      </h1>
    </div>

    {events.length === 0 ? (
      <p className="text-center text-gray-500 mt-10 text-sm sm:text-lg">
        No events found
      </p>
    ) : (
      <div className="w-full px-3 sm:px-6 lg:px-10 pb-10 sm:pb-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7">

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
                  className="w-full h-36 sm:h-44 md:h-48 object-cover"
                />
              )}

              <div className="p-3 sm:p-5 space-y-3 sm:space-y-4">

                {/* TITLE */}
                <h2 className="text-base sm:text-xl font-bold italic text-gray-800 break-words">
                  <span className="font-semibold mr-1">Title:</span>
                  {event.title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">

                  {/* LEFT */}
                  <div className="flex flex-col gap-2 sm:gap-3">

                    <div className="flex flex-wrap gap-1">
                      <span className="text-gray-800 font-semibold">Category:</span>
                      <span className="text-gray-800">{event.category}</span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      <span className="text-gray-800 font-semibold">Date:</span>
                      <span className="text-gray-800">
                        {new Date(event.eventDate).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      <span className="text-gray-800 font-semibold">City:</span>
                      <span className="text-gray-800">
                        {event.location?.city}
                      </span>
                    </div>

                  </div>

                  {/* RIGHT */}
                  <div className="flex flex-col gap-2 sm:gap-3 sm:items-end">

                    <div className="flex flex-wrap gap-1">
                      <span className="text-gray-800 font-semibold">Venue:</span>
                      <span className="text-gray-800">{event.venue}</span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      <span className="text-gray-800 font-semibold">Time:</span>
                      <span className="text-gray-800">
                        {event.startTime} - {event.endTime}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      <span className="text-gray-800 font-semibold">Price:</span>
                      <span className="text-gray-800">₹{event.ticketPrice}</span>
                    </div>

                  </div>

                </div>

                {/* ACTIONS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 pt-2 sm:pt-3">

                  <button
                    onClick={() => handleEdit(event._id)}
                    className="w-full py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(event._id)}
                    className="w-full py-2 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition"
                  >
                    Delete
                  </button>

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

export default AdminEvents;