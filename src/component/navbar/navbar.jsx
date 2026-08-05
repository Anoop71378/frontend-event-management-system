import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const navigate = useNavigate();

    const isLoggedIn = !!localStorage.getItem("token");

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
        window.location.reload(); 
    };
return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

            {/* Logo */}
            <div className="flex items-center">
                <img
                    src="/ticket-svgrepo-com.svg"
                    alt="Logo"
                    className="h-14 w-auto object-contain transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:drop-shadow-[0_10px_20px_rgba(99,102,241,0.4)]"
                />
            </div>

            {/* Reusable nav style */}
            {(() => {
                const navItemClass =
                    "relative px-3 py-2 rounded-lg transition-all duration-300 hover:text-indigo-600 hover:bg-indigo-50 hover:shadow-sm active:scale-95";
                return (
                    <>
                        {/* Desktop Links */}
                        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium text-xl">
                            {!isLoggedIn ? (
                                <>
                                    <a className={navItemClass} href="/login">
                                        Login
                                    </a>
                                    <a className={navItemClass} href="/signup">
                                        Signup
                                    </a>
                                </>
                            ) : (
                                <>
                                    <a className={navItemClass} href="/">
                                        Home
                                    </a>
                                    <a className={navItemClass} href="/profile">
                                        Profile
                                    </a>
                                    <button
                                        onClick={handleLogout}
                                        className={navItemClass}
                                    >
                                        Logout
                                    </button>
                                </>
                            )}
                        </nav>

                        {/* Mobile Button */}
                        <button
                            onClick={() => setOpen(!open)}
                            className="md:hidden flex flex-col gap-1"
                        >
                            <span className="w-6 h-0.5 bg-gray-800"></span>
                            <span className="w-6 h-0.5 bg-gray-800"></span>
                            <span className="w-6 h-0.5 bg-gray-800"></span>
                        </button>

                        {/* Mobile Menu */}
                        {open && (
                            <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 flex flex-col gap-2">
                                {!isLoggedIn ? (
                                    <>
                                        <a className={navItemClass} href="/">
                                            Home
                                        </a>
                                        <a className={navItemClass} href="/login">
                                            Login
                                        </a>
                                        <a className={navItemClass} href="/signup">
                                            Signup
                                        </a>
                                    </>
                                ) : (
                                    <>
                                        <a className={navItemClass} href="/profile">
                                            Profile
                                        </a>
                                        <button
                                            onClick={handleLogout}
                                            className={`${navItemClass} text-left`}
                                        >
                                            Logout
                                        </button>
                                    </>
                                )}
                            </div>
                        )}
                    </>
                );
            })()}

        </div>
    </header>
);
}