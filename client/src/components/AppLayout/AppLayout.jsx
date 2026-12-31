import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import BottomNav from "../BottomNav/BottomNav";
import { me } from "../../api";
import "./AppLayout.css";

export default function AppLayout() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function checkSession() {
      try {
        const result = await me();
        if (ignore) return;
        if (result.status === 401) navigate("/", { replace: true });
        else setReady(true);
      } catch {
        if (!ignore) setReady(true);
      }
    }

    checkSession();
    return () => {
      ignore = true;
    };
  }, [navigate]);

  if (!ready) return null;

  return (
    <div className="app-layout">
      <Outlet />
      <BottomNav />
    </div>
  );
}
