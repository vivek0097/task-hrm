export default function Topbar() {
  return (
    <header className="w-full bg-red-600 text-white py-3 px-6 flex items-center justify-between">
      <h1 className="font-bold text-lg">Company Dashboard</h1>
      
      {/* Right side user/menu placeholder */}
      <nav className="flex items-center gap-4">
        <button className="bg-white text-red-600 px-3 py-1 rounded text-sm">
          Profile
        </button>
        <button className="bg-white text-red-600 px-3 py-1 rounded text-sm">
          Logout
        </button>
      </nav>
    </header>
  );
}
