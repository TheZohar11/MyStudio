import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Text from "../../components/Text/Text";
import TextLarge from "../../components/TextLarge/TextLarge";
import lotus from "../../components/SVG/lotus-2-svgrepo-com.svg";
import Img from "../../components/Img/Img";
import { me } from "../../api";
import "./Home.css";
import Button from "../../components/Button/Button";

export default function Home() {
  const navigate = useNavigate();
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
      <Text text="YAEL'S YOGA STUDIO" />
      <TextLarge
        text={user ? `Good morning, ${user.firstName}` : "Good morning"}
      />
      <Text text="Ready for your practice today?" variant="tagline" />
      <div className="card-no-classes">
        <Img src={lotus} className="lotus" />
        <TextLarge text="No upcoming classes yet" size={20} />
        <Text
          text="Your mat is waiting. Browse the schedule and book your first class."
          variant="tagline"
          size={14}
        />
        <Button
          text="Book Your Next Class"
          type="button"
          onClick={() => navigate("/schedule")}
        />
      </div>
      {error ? <Text text={error} /> : null}
    </div>
  );
}
