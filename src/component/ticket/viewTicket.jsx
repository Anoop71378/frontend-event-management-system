import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

function ViewTicket() {
  const { id } = useParams();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  const getToken = () => localStorage.getItem("token");

  useEffect(() => {
    fetchTicket();
  }, [id]);

  const fetchTicket = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/ticket/single/${id}`,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      setTicket(res.data.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to load ticket");
    } finally {
      setLoading(false);
    }
  };

  const downloadTicket = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/api/ticket/download/${id}`,
        {
          responseType: "blob",
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      const url = window.URL.createObjectURL(new Blob([res.data]));

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${ticket.ticketNumber}.pdf`);

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert("Failed to download ticket");
    }
  };

  if (loading) return <h3>Loading ticket...</h3>;
  if (!ticket) return <h3>Ticket not found</h3>;

  const event = ticket.booking?.event;

return (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4 py-10">
    <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">

      {/* Header */}
      <div className="p-5 sm:p-6 border-b bg-gray-50 flex items-center justify-between">
        <Link to="/" className="text-blue-600 text-sm hover:underline">
          ← Back
        </Link>

        <span className="text-xs sm:text-sm text-gray-500">
          Ticket Details
        </span>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-8">

        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
          Ticket:- {ticket.ticketNumber}
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          View your booking Details in the Ticket
        </p>

        <hr className="my-5" />

        {/* EVENT DETAILS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 text-sm">

          <p><span className="font-semibold text-gray-900">Title:</span> {event?.title}</p>
          <p><span className="font-semibold text-gray-900">Category:</span> {event?.category}</p>

          <p><span className="font-semibold text-gray-900">Venue:</span> {event?.venue}</p>
          <p><span className="font-semibold text-gray-900">City:</span> {event?.location?.city}</p>

          <p>
            <span className="font-semibold text-gray-900">Date:</span>{" "}
            {event?.eventDate
              ? new Date(event.eventDate).toLocaleDateString()
              : "N/A"}
          </p>

          <p><span className="font-semibold text-gray-900">Start:</span> {event?.startTime}</p>
          <p><span className="font-semibold text-gray-900">End:</span> {event?.endTime}</p>

          

          <p className="break-all sm:col-span-2">
            <span className="font-semibold text-gray-900">Ticket ID:</span> {ticket._id}
          </p>
        </div>

        
        {ticket.qrCode && (
          <div className="mt-8 flex flex-col items-center">
            <div className="p-4 bg-gray-50 rounded-xl border">
              <img
                src={ticket.qrCode}
                alt="QR Code"
                className="w-36 sm:w-44"
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Scan this QR at the venue
            </p>
          </div>
        )}

        
        <button
          onClick={downloadTicket}
          className="mt-8 w-full sm:w-auto sm:px-8 sm:mx-auto block bg-blue-600 hover:bg-blue-700 active:scale-[0.99] transition text-white py-3 rounded-xl font-medium shadow-md"
        >
          Download Ticket
        </button>

      </div>
    </div>
  </div>
);
}

export default ViewTicket;


