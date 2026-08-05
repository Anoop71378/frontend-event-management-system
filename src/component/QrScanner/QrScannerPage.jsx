import { useEffect, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function QrScannerPage() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      { fps: 10, qrbox: 250 },
      false
    );

    const onScanSuccess = async (decodedText) => {
      try {
        setLoading(true);
        setMessage("Verifying...");

        const ticketId = decodedText.trim();
        const token = localStorage.getItem("token");

        const res = await axios.post(
          "http://localhost:3000/api/scan/true",
          { ticketId },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setMessage("✅ " + res.data.message);

        // Stop scanner
        await scanner.clear();

        // Redirect back to /scan after 2 seconds
        setTimeout(() => {
          navigate("/admin");
        }, 2000);

      } catch (err) {
        setMessage(` Invalid or Already Used Ticket err.message `);

        setTimeout(() => {
          setMessage("");
        }, 2000);
      } finally {
        setLoading(false);
      }
    };

    scanner.render(onScanSuccess);

    return () => {
      scanner.clear().catch(() => {});
    };
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4 sm:p-6">
      <h1 className="text-xl sm:text-2xl font-bold mb-4 text-center">
        Scan Ticket QR Code
      </h1>

      <div
        id="reader"
        className="w-full max-w-xs sm:max-w-md bg-white p-3 sm:p-4 rounded-xl shadow-lg"
      />

      <p className="mt-4 font-medium text-center text-lg">
        {loading ? "Scanning..." : message}
      </p>
    </div>
  );
}