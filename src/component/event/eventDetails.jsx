import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

  useEffect(() => {
    getEvent();
  }, [id]);

  const getEvent = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        `${API}/api/event/getSingle/${id}`
      );

      
      setEvent(res.data.data);
      setError("");
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load event"
      );
    } finally {
      setLoading(false);
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading...
      </div>
    );
  }

  
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        {error}
      </div>
    );
  }


  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Event not found
      </div>
    );
  }

return (
  <div className="min-h-screen bg-slate-100">

    {/* Back Button */}
    <div className="max-w-6xl mx-auto px-4 pt-5">
      <button
        onClick={() => window.history.back()}
        className="text-blue-600 font-semibold hover:text-blue-800 transition"
      >
        ← Back
      </button>
    </div>

    {/* Banner */}
    {event.bannerImage && (
      <div className="max-w-6xl mx-auto px-4 mt-4">
        <img
          src={`${API}${event.bannerImage}`}
          alt="banner"
          className="w-full h-48 sm:h-64 md:h-80 object-cover rounded-2xl shadow-lg"
        />
      </div>
    )}

    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">

      {/* Title Section */}
      <div className="bg-white rounded-2xl shadow-md p-5 md:p-8">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
          <span className="font-bold">Title:</span> {event.title}
        </h1>

        <p className="mt-3 text-sm sm:text-base text-gray-700 leading-relaxed">
          <span className="font-semibold">Description:</span>{" "}
          {event.description}
        </p>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Event Info */}
        <div className="bg-white rounded-2xl shadow-md p-5 space-y-3">
          <h2 className="text-xl font-bold">Event Information</h2>

          <Info label="Category" value={event.category} />
          <Info label="Venue" value={event.venue} />
          <Info label="Date" value={new Date(event.eventDate).toLocaleDateString()} />
          <Info label="Time" value={`${event.startTime} - ${event.endTime}`} />
          <Info label="Featured" value={event.isFeatured ? "Yes" : "No"} />
        </div>

        {/* Location */}
        <div className="bg-white rounded-2xl shadow-md p-5 space-y-3">
          <h2 className="text-xl font-bold">Location</h2>

          <Info label="City" value={event.location?.city} />
          <Info label="State" value={event.location?.state} />
          <Info label="Country" value={event.location?.country} />
          <Info label="Pincode" value={event.location?.pincode} />

          {/* Ticket Box */}
          <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4">
            <p className="text-sm text-gray-500">Ticket Price</p>
            <p className="text-2xl font-bold text-green-600">
              ₹{event.ticketPrice}
            </p>
          </div>

          <Info
            label="Available Seats"
            value={`${event.availableSeats}/${event.totalSeats}`}
          />
        </div>
      </div>

      {/* Images Section */}
      {(event.thumbnailImage || event.galleryImages?.length > 0) && (
        <div className="bg-white rounded-2xl shadow-md p-5 md:p-6">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Thumbnail */}
            {event.thumbnailImage && (
              <div>
                <h2 className="text-xl font-bold mb-3">Thumbnail</h2>

                <img
                  src={`${API}${event.thumbnailImage}`}
                  alt="thumbnail"
                  className="w-full h-64 sm:h-72 md:h-80 object-cover rounded-xl shadow"
                />
              </div>
            )}

            {/* Gallery */}
            {event.galleryImages?.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-3">Event Gallery</h2>

                <div className="">
                  {event.galleryImages.slice(0, 4).map((img, i) => (
                    <img
                      key={i}
                      src={`${API}${img}`}
                      alt={`gallery-${i}`}
                      className="w-full h-64 sm:h-72 md:h-80 object-cover rounded-xl shadow hover:scale-105 transition duration-300"
                    />
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Booking Button */}
          <div className="mt-8 flex justify-center">
            <Link
              to={`/booking/${event._id}`}
              className="
                w-full
                sm:w-auto
                text-center
                bg-blue-600
                hover:bg-blue-700
                text-white
                font-semibold
                px-8
                py-3
                rounded-xl
                shadow-lg
                transition
                active:scale-95
              "
            >
              🎟 Book Now
            </Link>
          </div>

        </div>
      )}
    </div>
  </div>
);

/* Reusable component */
function Info({ label, value }) {
  return (
    <p className="text-sm sm:text-base text-gray-700">
      <span className="font-semibold">{label}:</span>{" "}
      {value || "-"}
    </p>
  );
}
}

export default EventDetails;

