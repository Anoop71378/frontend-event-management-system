export default function Header({ title }) {
  return (
    <header className="bg-white px-4 sm:px-6 py-4 flex justify-between items-center">
      <h2 className="text-lg sm:text-xl font-bold">{title}</h2>

      <div className="flex items-center gap-3">
        <div className="text-right hidden sm:block">
          <p className="font-medium">Admin</p>
          <p className="text-sm text-gray-500">Event Manager</p>
        </div>

        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
          A
        </div>
      </div>
    </header>
  );
}