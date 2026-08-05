import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function BookingDashboard() {
  const navigate = useNavigate();
  const { eventId } = useParams();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [creating, setCreating] = useState(false);

  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState({});

  // ---------------- FETCH BOOKINGS ----------------
  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token || token === "undefined") {
        navigate("/signup");
        return;
      }

      const res = await axios.get(
        "http://localhost:3000/api/booking/showBooking",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const filtered = (res.data.bookings || []).filter(
        (b) => b.event?._id === eventId
      );

      setBookings(filtered);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [eventId]);

  // ---------------- CREATE BOOKING ----------------
  const createBooking = async (e) => {
    e.preventDefault();

    try {
      setCreating(true);

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:3000/api/booking/create",
        { eventId, quantity: Number(quantity) },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setQuantity("");
      setMessage("Booking created 🎉");
      fetchBookings();
    } catch (error) {
      setMessage(error.response?.data?.message);
    } finally {
      setCreating(false);
    }
  };

  // ---------------- CANCEL BOOKING ----------------
  const cancelBooking = async (bookingId) => {
    try {
      setActionLoadingId(bookingId);

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:3000/api/booking/cancel/${bookingId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setBookings((prev) =>
        prev.filter((b) => b._id !== bookingId)
      );
    } catch (error) {
      console.log(error);
    } finally {
      setActionLoadingId(null);
    }
  };

  // ---------------- PAYMENT ----------------
  const handlePayment = async (bookingId) => {
    const token = localStorage.getItem("token");

    try {
      setActionLoadingId(bookingId);

      setPaymentStatus((prev) => ({
        ...prev,
        [bookingId]: "processing",
      }));

      const { data } = await axios.post(
        "http://localhost:3000/api/payment/create-order",
        { bookingId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const order = data.order;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        order_id: order.id,

        handler: async function (response) {
          try {
            const res = await axios.post(
              "http://localhost:3000/api/payment/verify",
              response,
              { headers: { Authorization: `Bearer ${token}` } }
            );

            alert("Payment Success 🎉");

            setPaymentStatus((prev) => ({
              ...prev,
              [bookingId]: "success",
            }));

            setBookings((prev) =>
              prev.map((b) =>
                b._id === bookingId
                  ? {
                      ...b,
                      bookingStatus: "confirmed",
                      ticket: res.data.data.ticket,
                    }
                  : b
              )
            );

          } catch (err) {
            setPaymentStatus((prev) => ({
              ...prev,
              [bookingId]: "failed",
            }));
          } finally {
            setActionLoadingId(null);
          }
        },

        modal: {
          ondismiss: function () {
            setPaymentStatus((prev) => ({
              ...prev,
              [bookingId]: "failed",
            }));
            setActionLoadingId(null);
          },
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", function () {
        setPaymentStatus((prev) => ({
          ...prev,
          [bookingId]: "failed",
        }));
        setActionLoadingId(null);
      });

      rzp.open();

    } catch (error) {
      console.log(error);

      setPaymentStatus((prev) => ({
        ...prev,
        [bookingId]: "failed",
      }));

      setActionLoadingId(null);
    }
  };

  // ---------------- LOADING ----------------
  if (loading) return <h2 className="text-center mt-10">Loading...</h2>;

  return (
    <div className="min-h-fit bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">

      {/* HEADER */}
      <div className="max-w-4xl mx-auto mb-8">

        <button
          onClick={() => navigate(-1)}
          className="text-blue-600 hover:underline text-sm"
        >
          ← Back
        </button>

        <h1 className="text-3xl font-bold text-center mt-4">
          Booking Dashboard
        </h1>

        <p className="text-center text-gray-500 text-sm">
          Manage bookings, payments & tickets
        </p>
      </div>

      {/* CREATE BOOKING */}
      <div className="max-w-4xl mx-auto bg-white p-5 rounded-xl border mb-6">

        <form onSubmit={createBooking} className="flex gap-3 flex-col sm:flex-row">

          <input
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            type="number"
            placeholder="Quantity"
            className="border px-3 py-2 rounded w-full sm:w-40"
          />

          <button
            className="bg-blue-600 text-white px-5 py-2 rounded"
            disabled={creating}
          >
            {creating ? "Creating..." : "Create Booking"}
          </button>

        </form>

        {message && (
          <p className="text-green-600 text-sm mt-2">{message}</p>
        )}
      </div>

      {/* BOOKINGS LIST */}
      <div className="max-w-4xl mx-auto space-y-4">

        {bookings.length === 0 && (
          <div className="bg-white p-6 text-center text-gray-500 border rounded">
            No bookings found
          </div>
        )}

        {bookings.map((b) => (
          <div
            key={b._id}
            className="bg-white border p-5 rounded-xl"
          >

            {/* HEADER */}
            <div className="flex justify-between flex-col sm:flex-row gap-2">
              <h3 className="font-semibold text-lg">
                {b.event?.title}
              </h3>

              <div className="text-sm text-gray-600 flex gap-4">
                <span>Qty: {b.quantity}</span>
                <span>
                  Amount: ₹{b.amount || b.totalAmount || 0}
                </span>
              </div>
            </div>

            {/* STATUS */}
            <div className="mt-2">
              <span className="text-xs px-3 py-1 bg-gray-100 rounded">
                {b.bookingStatus}
              </span>
            </div>

            {/* ACTIONS */}
            <div className="mt-4 flex gap-2 flex-wrap">

              {/* PAY */}
              {b.bookingStatus === "pending" && (
                <button
                  onClick={() => handlePayment(b._id)}
                  disabled={actionLoadingId === b._id}
                  className="bg-green-600 text-white px-4 py-2 rounded"
                >
                  {paymentStatus[b._id] === "processing" && "Processing..."}
                  {paymentStatus[b._id] === "failed" && "Payment Failed ❌"}
                  {!paymentStatus[b._id] && "Pay Now"}
                </button>
              )}

              {/* CANCEL */}
              {b.bookingStatus === "pending" && (
                <button
                  onClick={() => cancelBooking(b._id)}
                  disabled={actionLoadingId === b._id}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  {actionLoadingId === b._id
                    ? "Cancelling..."
                    : "Cancel"}
                </button>
              )}

              {/* VIEW TICKET */}
              {b.bookingStatus === "confirmed" && (
                <button
                  onClick={() => {
                    setActionLoadingId(b._id);
                    setTimeout(() => {
                      navigate(`/tickets/${b.ticket._id}`);
                      setActionLoadingId(null);
                    }, 300);
                  }}
                  disabled={actionLoadingId === b._id}
                  className="bg-purple-600 text-white px-4 py-2 rounded"
                >
                  {actionLoadingId === b._id
                    ? "Opening..."
                    : "View Ticket 🎫"}
                </button>
              )}

              {b.bookingStatus === "cancelled" && (
                <span className="text-gray-500 text-sm">
                  Booking Cancelled
                </span>
              )}

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}