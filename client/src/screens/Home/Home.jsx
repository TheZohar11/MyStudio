import { useEffect, useState } from "react";
import Text from "../../components/Text/Text";
import TextLarge from "../../components/TextLarge/TextLarge";
import { me } from "../../api";
import "./Home.css";

export default function Home() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function getUser() {
      setError("");
      try {
        const result = await me();
        if (ignore) return;
        if (!result.ok) {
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
  }, []);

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
