import Sidebar from "./Sidebar";
import Header from "./Header";
import { useState } from "react";

export default function AdminLayout({ children, title }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* SIDEBAR (FIXED ALWAYS ON DESKTOP) */}
      <div className="fixed top-0 left-0 h-full z-40">
        <Sidebar open={open} setOpen={setOpen} />
      </div>

      {/* MAIN WRAPPER */}
      <div className="lg:ml-64 flex flex-col min-h-screen">

        {/* HEADER (FIXED TOP) */}
        <div className="fixed top-0 right-0 left-0 lg:left-64 z-30 bg-white shadow">

          <div className="flex items-center">

            {/* mobile menu */}
            <button
              className="lg:hidden p-4 text-2xl"
              onClick={() => setOpen(true)}
            >
              ☰
            </button>

            <div className="flex-1">
              <Header title={title} />
            </div>
          </div>
        </div>

        {/* CONTENT AREA */}
        <main className="pt-20 lg:pt-24 p-4 sm:p-6 lg:p-8">

          <div className="max-w-[1600px] mx-auto w-full">
            {children}
          </div>

        </main>

      </div>
    </div>
  );
}