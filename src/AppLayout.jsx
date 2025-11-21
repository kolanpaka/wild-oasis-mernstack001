import { Outlet, useNavigate } from "react-router-dom";
import SideBar from "./UI/SideBar";
import Nav from "./UI/Nav";
import { useEffect } from "react";
import { Authenticate } from "./context/Authenticate";
import toast from "react-hot-toast";
export default function AppLayout() {
  const navigate = useNavigate();
  useEffect(() => {
    const handler = (e) => {
      toast.error(e.detail?.message || "please try to login again...", {
        id: "session-expired",
      });
      navigate("login");
    };
    window.addEventListener("app-logout", handler);
    return () => window.removeEventListener("app-logout", handler);
  }, [navigate]);
  return (
    <Authenticate>
      <div className="flex-center grid h-screen grid-cols-[260px_1fr] grid-rows-[auto_1fr] items-start">
        <div className="row-span-3 self-stretch border-r-1 border-slate-100 py-8">
          <SideBar />
        </div>
        <div>
          <Nav />
        </div>
        <div className="row-span-2 self-stretch overflow-y-scroll bg-[#F9FAFB] py-[43px]">
          <div className="m-auto h-full max-w-[1145px]">
            <Outlet />
          </div>
        </div>
      </div>
    </Authenticate>
  );
}
