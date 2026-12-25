import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Text from "../../components/Text/Text";
import TextLarge from "../../components/TextLarge/TextLarge";
import { me } from "../../api";
import "./Home.css";

export default function Home() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let ignore = false;

    async function getUser() {
      setError("");
      try {
        const result = await me();
        if (ignore) return;
        if (!result.ok) {
          if (result.status === 401) {
            navigate("/", { replace: true });
            return;
          }
          setError(result.data?.error || "Could not load your account");
          return;
        }
        setUser(result.data);
      } catch {
        if (!ignore) setError("Could not reach server");
      }
    }

    getUser();
    return () => {
      ignore = true;
    };
  }, [navigate]);

  return (
    <div className="main-div">
      <Text text="YAELS YOGA STUDIO" />
      <TextLarge
        text={user ? `Good morning, ${user.firstName}` : "Good morning"}
      />
      {error ? <Text text={error} /> : null}
    </div>
  );
}
