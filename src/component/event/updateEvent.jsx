import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    venue: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    eventDate: "",
    startTime: "",
    endTime: "",
    ticketPrice: "",
    totalSeats: "",
    availableSeats: "",
    isFeatured: false,
    bannerImage: "",
    thumbnailImage: "",
    promoVideo: "",
    galleryImages: [],
  });

  const [files, setFiles] = useState({
    bannerImage: null,
    thumbnailImage: null,
    promoVideo: null,
    galleryImages: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const inputClass =
    "w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none";

  const getImageUrl = (img) => {
    if (!img) return "";
    if (img.startsWith("/uploads")) return `${API}${img}`;
    return `${API}/uploads/${img}`;
  };


  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("token");

        const res = await axios.get(`${API}/api/event/edit/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const event = res.data.data;

        setFormData({
          title: event.title || "",
          description: event.description || "",
          category: event.category || "",
          venue: event.venue || "",

          address: event.location?.address || "",
          city: event.location?.city || "",
          state: event.location?.state || "",
          country: event.location?.country || "",
          pincode: event.location?.pincode || "",

          eventDate: event.eventDate?.split("T")[0] || "",
          startTime: event.startTime || "",
          endTime: event.endTime || "",
          ticketPrice: event.ticketPrice || "",
          totalSeats: event.totalSeats || "",
          availableSeats: event.availableSeats || "",
          isFeatured: event.isFeatured || false,

          bannerImage: event.bannerImage || "",
          thumbnailImage: event.thumbnailImage || "",
          promoVideo: event.promoVideo || "",
          galleryImages: event.galleryImages || [],
        });

        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load event");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, API]);

  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  
  const handleFileChange = (e) => {
    const { name, files: selectedFiles } = e.target;

    if (name === "galleryImages") {
      setFiles((prev) => ({
        ...prev,
        galleryImages: Array.from(selectedFiles),
      }));
    } else {
      setFiles((prev) => ({
        ...prev,
        [name]: selectedFiles[0],
      }));
    }
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      // append normal fields
      Object.entries(formData).forEach(([key, value]) => {
        if (
          key !== "bannerImage" &&
          key !== "thumbnailImage" &&
          key !== "promoVideo" &&
          key !== "galleryImages"
        ) {
          data.append(key, value);
        }
      });

      // append files only once
      if (files.bannerImage) {
        data.append("bannerImage", files.bannerImage);
      }

      if (files.thumbnailImage) {
        data.append("thumbnailImage", files.thumbnailImage);
      }

      if (files.promoVideo) {
        data.append("promoVideo", files.promoVideo);
      }

      files.galleryImages.forEach((file) => {
        data.append("galleryImages", file);
      });

      const token = localStorage.getItem("token");

      await axios.put(`${API}/api/event/update/${id}`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Event Updated Successfully");
      navigate("/admin");
    } catch (err) {
      console.log("UPDATE ERROR:", err.response?.data);
      alert(err.response?.data?.message || "Update failed");
    }
  };

  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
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

  
 return (
  <div className="max-w-5xl mx-auto space-y-6">

    {/* Header */}
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => window.history.back()}
        className="text-xl font-bold"
      >
        ←
      </button>

      <h1 className="text-2xl font-semibold">
        Edit Event
      </h1>
    </div>

    <form onSubmit={handleSubmit} className="space-y-6">

      <input
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Title"
        className={inputClass}
      />

      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Description"
        className={inputClass}
      />

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        className={inputClass}
      >
        <option value="">Select Category</option>
        <option value="Conference">Conference</option>
        <option value="Workshop">Workshop</option>
        <option value="Music">Music</option>
        <option value="Festival">Festival</option>
        <option value="Sports">Sports</option>
        <option value="Other">Other</option>
      </select>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

        <input name="address" value={formData.address} onChange={handleChange} className={inputClass} placeholder="Address" />
        <input name="city" value={formData.city} onChange={handleChange} className={inputClass} placeholder="City" />
        <input name="state" value={formData.state} onChange={handleChange} className={inputClass} placeholder="State" />
        <input name="country" value={formData.country} onChange={handleChange} className={inputClass} placeholder="Country" />
        <input name="pincode" value={formData.pincode} onChange={handleChange} className={inputClass} placeholder="Pincode" />

        <input type="date" name="eventDate" value={formData.eventDate} onChange={handleChange} className={inputClass} />
        <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} className={inputClass} />
        <input type="time" name="endTime" value={formData.endTime} onChange={handleChange} className={inputClass} />

        <input type="number" name="ticketPrice" value={formData.ticketPrice} onChange={handleChange} className={inputClass} placeholder="Ticket Price" />
        <input type="number" name="totalSeats" value={formData.totalSeats} onChange={handleChange} className={inputClass} placeholder="Total Seats" />
        <input type="number" name="availableSeats" value={formData.availableSeats} onChange={handleChange} className={inputClass} placeholder="Available Seats" />

      </div>

      <input type="file" name="bannerImage" onChange={handleFileChange} />
      <input type="file" name="thumbnailImage" onChange={handleFileChange} />
      <input type="file" name="promoVideo" onChange={handleFileChange} />
      <input type="file" name="galleryImages" multiple onChange={handleFileChange} />

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name="isFeatured"
          checked={formData.isFeatured}
          onChange={handleChange}
        />
        Featured Event
      </label>

      <button
        type="submit"
        className="w-full bg-green-600 text-white py-3 rounded-xl"
      >
        Update Event
      </button>

    </form>
  </div>
);
}