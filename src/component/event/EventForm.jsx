import { useState } from "react";
import axios from "axios";

export default function EventForm() {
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
  });

  const [files, setFiles] = useState({
    bannerImage: null,
    thumbnailImage: null,
    promoVideo: null,
    galleryImages: [],
  });

  // ---------------- INPUT ----------------
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // ---------------- FILES ----------------
  const handleFileChange = (e) => {
    const { name, files: selected } = e.target;

    if (name === "galleryImages") {
      setFiles((prev) => ({
        ...prev,
        galleryImages: [...selected],
      }));
    } else {
      setFiles((prev) => ({
        ...prev,
        [name]: selected[0],
      }));
    }
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    // TEXT FIELDS (FLAT - IMPORTANT)
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "isFeatured") {
        data.append(key, value);
      } else if (
        ["ticketPrice", "totalSeats", "availableSeats"].includes(key)
      ) {
        data.append(key, Number(value));
      } else {
        data.append(key, value);
      }
    });

    // FILES
    if (files.bannerImage) data.append("bannerImage", files.bannerImage);
    if (files.thumbnailImage) data.append("thumbnailImage", files.thumbnailImage);
    if (files.promoVideo) data.append("promoVideo", files.promoVideo);

    files.galleryImages.forEach((file) => {
      data.append("galleryImages", file);
    });

    const token = localStorage.getItem("token");

    try {
      const res = await axios.post(
        "http://localhost:3000/api/event/create",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Event Created Successfully");
      console.log(res.data);
    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Error creating event");
    }
  };

  const inputClass =
    "w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm sm:text-base";

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-5xl mx-auto">

      {/* BASIC */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Basic Info</h2>

        <input name="title" value={formData.title} onChange={handleChange} placeholder="Title" className={inputClass} />
        <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" className={`${inputClass} mt-3`} />

        <select name="category" value={formData.category} onChange={handleChange} className={`${inputClass} mt-3`}>
          <option value="">Select Category</option>
          <option value="Conference">Conference</option>
          <option value="Workshop">Workshop</option>
          <option value="Music">Music</option>
          <option value="Festival">Festival</option>
          <option value="Sports">Sports</option>
          <option value="Other">Other</option>
        </select>

        <input name="venue" value={formData.venue} onChange={handleChange} placeholder="Venue" className={`${inputClass} mt-3`} />
      </div>

      {/* LOCATION (FLAT) */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Location</h2>

        <input name="address" value={formData.address} onChange={handleChange} placeholder="Address" className={inputClass} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
          <input name="city" value={formData.city} onChange={handleChange} placeholder="City" className={inputClass} />
          <input name="state" value={formData.state} onChange={handleChange} placeholder="State" className={inputClass} />
          <input name="country" value={formData.country} onChange={handleChange} placeholder="Country" className={inputClass} />
          <input name="pincode" value={formData.pincode} onChange={handleChange} placeholder="Pincode" className={inputClass} />
        </div>
      </div>

      {/* SCHEDULE */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Schedule</h2>

        <input type="date" name="eventDate" value={formData.eventDate} onChange={handleChange} className={inputClass} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
          <input type="time" name="startTime" value={formData.startTime} onChange={handleChange} className={inputClass} />
          <input type="time" name="endTime" value={formData.endTime} onChange={handleChange} className={inputClass} />
        </div>
      </div>

      {/* TICKETS */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Tickets</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input name="ticketPrice" value={formData.ticketPrice} onChange={handleChange} placeholder="Price" className={inputClass} />
          <input name="totalSeats" value={formData.totalSeats} onChange={handleChange} placeholder="Total Seats" className={inputClass} />
          <input name="availableSeats" value={formData.availableSeats} onChange={handleChange} placeholder="Available Seats" className={inputClass} />
        </div>
      </div>

      {/* MEDIA */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Media</h2>

        <input type="file" name="bannerImage" onChange={handleFileChange} />
        <input type="file" name="thumbnailImage" onChange={handleFileChange} className="mt-3" />
        <input type="file" name="promoVideo" onChange={handleFileChange} className="mt-3" />
        <input type="file" name="galleryImages" multiple onChange={handleFileChange} className="mt-3" />
      </div>

      {/* FEATURE */}
      <div className="bg-white p-6 rounded-xl shadow">
        <label className="flex items-center gap-3">
          <input type="checkbox" name="isFeatured" checked={formData.isFeatured} onChange={handleChange} />
          Featured Event
        </label>
      </div>

      {/* SUBMIT */}
      <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700">
        Create Event
      </button>

    </form>
  );
}