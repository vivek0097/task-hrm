import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import RightRail from "./RightRail";
import Topbar from "./Topbar";

export default function Layout(){
  return (
    <div className="min-h-screen bg-amber-50">
      <Topbar />
      <div className="max-w-7xl mx-auto grid grid-cols-[minmax(0,240px)_1fr_minmax(0,260px)] gap-6 p-6">
        <aside className="hidden md:block"><Sidebar/></aside>
        <main className="bg-white p-6 rounded shadow"><Outlet/></main>
        <aside className="hidden lg:block"><RightRail/></aside>
      </div>
      {/* responsive sidebar/mobile handled inside Sidebar/Topbar */}
    </div>
  );
}
