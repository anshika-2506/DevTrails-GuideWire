import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slateNight text-white">
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-72 w-72 rounded-full bg-cyanGlow/20 blur-3xl" />
        <div className="absolute right-[-8%] top-20 h-80 w-80 rounded-full bg-sunrise/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-goldRush/10 blur-3xl" />
        <div className="absolute inset-0 bg-grid bg-[size:28px_28px] opacity-[0.08]" />
      </div>
      <div className="px-4 py-4 md:px-6">
        <NavBar />
        <Outlet />
      </div>
    </div>
  );
}
