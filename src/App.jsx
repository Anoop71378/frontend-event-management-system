import { Routes, Route } from "react-router-dom";
import Layout from "./component/layout/Layout";

import Signup from "./component/form/Signup";
import Login from "./component/form/Login";
import Profile from "./component/form/Profile";
import CreateEventPage from "./component/event/createEvent.jsx";
import AdminLayout from "./component/admin/AdminLayout.jsx"
import Events from "./component/event/showEvent.jsx";
import EventDetails from "./component/event/eventDetails.jsx"
import ProtectedRoute, { Change } from "./component/protected/ProtectedRoute.jsx"
import BookingDashboard from "./component/booking/createBooking.jsx";
import ViewTicket from "./component/ticket/viewTicket.jsx";
import UpdateEventPage from "./component/event/updateEvent.jsx"
import AdminDashboard from "./component/admin/AdminDashboard.jsx";
import QrScannerPage from "./component/QrScanner/QrScannerPage.jsx";
import AdminEvents from "./component/event/Events.jsx";
import EditEvent from "./component/event/updateEvent.jsx";
import AdminSignUp from "./component/form/adminSignup.jsx";
import ResetPassword from "./component/form/resetPassword.jsx";
import ForgotPassword from "./component/form/forgotPassword.jsx";
import ChangePassword from "./component/form/changePassword.jsx";


export default function App() {
  return (
    <Routes>

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout title="Dashboard">
              <AdminDashboard />
            </AdminLayout>
          </ProtectedRoute>
        }
      />

      {/* CREATE */}
      <Route
        path="/create-event"
        element={
          <ProtectedRoute>
            <CreateEventPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/update-event/:id"
        element={
          <ProtectedRoute>
            <UpdateEventPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/scan"
        element={
          <ProtectedRoute>
            <AdminLayout title="QR Scanner">
              <QrScannerPage />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
       <Route
        path="/event"
        element={
          <ProtectedRoute>
            <AdminLayout title="Event Details">
              <AdminEvents />
            </AdminLayout>
          </ProtectedRoute>
        }
      />
       <Route
        path="/edit-event/:id"
        element={
          <ProtectedRoute>
            <AdminLayout title="Edit Events Details">
              <EditEvent/>
            </AdminLayout>
          </ProtectedRoute>
        }
      />
      <Route
       path="/profileId" element={
        <ProtectedRoute>
          <AdminLayout title="Profile">
            <Profile/>
          </AdminLayout>
        </ProtectedRoute>
       }
      />

      <Route
       path="change-passwordAdmin" element={
        <ProtectedRoute>
          <AdminLayout title={"password Change"}>
            <ChangePassword/>
          </AdminLayout>
        </ProtectedRoute>
       }
      />
      
      <Route path="/" element={<Layout />}>
        <Route index element={<Events />} />
        <Route path="event/:id" element={<EventDetails />} />
        <Route path="signup" element={<Signup />} />
        <Route path="adminSignup" element={<AdminSignUp/>} />
        <Route path="login" element={<Login />} />
        <Route path="/reset-password" element={<ResetPassword/>}/>
        <Route path="/forgot-password" element={<ForgotPassword/>}/>
        <Route path="profile" element={<Profile />} />
        <Route path="change-password" element={
          <Change>  
            <ChangePassword/>
          </Change>
          }/>
        <Route path="booking/:eventId" element={<BookingDashboard />} />
        <Route path="tickets/:id" element={<ViewTicket />} />


        <Route path="*" element={<h1>404 - Page Not Found</h1>} />

      </Route>
    </Routes>
  );
}
