import AdminLayout from "../admin/AdminLayout";
import EventForm from "./EventForm";

export default function CreateEventPage() {
  return (
    <AdminLayout title="Create Event">
      <EventForm />
    </AdminLayout>
  );
}