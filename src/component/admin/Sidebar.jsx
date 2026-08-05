import { useNavigate, useLocation } from "react-router-dom";


export default function Sidebar({ open, setOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const isActive = (path) => location.pathname.startsWith(path);

  const btnClass = (path) =>
    `w-full text-left px-4 py-3 rounded-lg transition ${
      isActive(path) ? "bg-blue-600" : "hover:bg-slate-800"
    }`;

  const handleNav = (path) => {
    navigate(path);
    setOpen(false); // close on mobile
  };

  return (
    <>
      {/* Overlay (mobile) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`
        fixed md:static z-50 top-0 left-0 h-full w-64 bg-slate-900 text-white
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
      >
        {/* TITLE */}
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h1 className="text-xl font-bold">Event Admin</h1>

          {/* close button (mobile) */}
          <button
            className="md:hidden text-white text-xl"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>

        {/* MENU */}
        <nav className="p-4 flex flex-col gap-2">
          <button onClick={() => handleNav("/admin")} className={btnClass("/admin")}>
            Dashboard
          </button>

          <button onClick={() => handleNav("/create-event")} className={btnClass("/create-event")}>
            Create Event
          </button>

          <button onClick={() => handleNav("/event")} className={btnClass("/event")}>
            Events Details
          </button>

          <button onClick={() => handleNav("/scan")} className={btnClass("/scan")}>
            QR Scanner
          </button>

            <button onClick={() => handleNav("/profileId")} className={btnClass("/profileId")}>
            Profile
          </button>

          
            <button onClick={() => handleNav("/change-passwordAdmin")} className={btnClass("/change-passwordAdmin")}>
            Change Password
          </button>

          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </nav>
      </aside>
    </>
  );
}