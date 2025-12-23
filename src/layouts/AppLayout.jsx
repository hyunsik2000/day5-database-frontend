import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="w-240 mx-auto">
        <div className="py-10">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
