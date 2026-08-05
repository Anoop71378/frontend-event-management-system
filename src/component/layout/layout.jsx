import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import { Outlet, useLocation } from "react-router-dom";

export default function Layout() {
  const location = useLocation();

  const hideFooterRoutes = ["/signup", "/login", "/adminSignup", "/forgot-password", "/reset-password", "/change-password"];
  const hideFooter =
    hideFooterRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <Outlet />
      </main>

      {!hideFooter && <Footer />}
    </div>
  );
}