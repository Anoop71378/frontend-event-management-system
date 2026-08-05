import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                    {/* Company Info */}
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-bold italic text-white mb-3">
                            EventPro
                        </h2>

                        <p className="text-sm sm:text-base italic leading-relaxed text-gray-300 max-w-md mx-auto md:mx-0">
                            Discover and manage a wide range of events including Conferences,
                            Workshops, Music Concerts, Festivals, Sports Competitions, and many
                            more. EventPro helps connect organizers and attendees through a
                            seamless platform designed to make every event memorable and
                            successful.
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col items-center md:items-end gap-4">

                        <div className="flex items-center gap-3">
                            <FaMapMarkerAlt className="text-pink-400 text-lg" />
                            <span className="italic">Lucknow, Uttar Pradesh</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <FaPhoneAlt className="text-pink-400 text-lg" />
                            <span className="italic">+91 98765 43210</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <FaEnvelope className="text-pink-400 text-lg" />
                            <span className="italic">info@eventpro.com</span>
                        </div>

                        {/* Social Icons */}
                        <div className="flex gap-4 mt-3">
                            <a
                                href="#"
                                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-pink-500 transition-all duration-300"
                            >
                                <FaFacebookF />
                            </a>

                            <a
                                href="#"
                                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-pink-500 transition-all duration-300"
                            >
                                <FaInstagram />
                            </a>

                            <a
                                href="#"
                                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-pink-500 transition-all duration-300"
                            >
                                <FaLinkedinIn />
                            </a>
                        </div>

                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-white/10 mt-8 pt-6 text-center italic text-sm text-gray-400">
                    © {new Date().getFullYear()} EventPro. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
}