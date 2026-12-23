import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TextLarge from "../../components/TextLarge/TextLarge";
import Text from "../../components/Text/Text";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import lotus from "../../components/SVG/lotus-2-svgrepo-com.svg";
import Tab from "../../components/Tab/Tab";
import { login } from "../../api";
import "./Landing.css";

export default function Landing() {
  const [email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [tab, setTab] = useState("login");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();
    setMessage("");
    try {
      const result = await login(email, Password);
      if (!result.ok) {
        setMessage(result.data?.error || "Login failed");
        return;
      }
      navigate("/home");
    } catch {
      setMessage("Could not reach the server");
    }
  }

  return (
    <main className="landing">
      <header className="header">
        <img className="lotus" src={lotus} alt="" />
        <TextLarge text="Yael's Yoga Studio" />
        <Text text="Find your flow. Book your mat." variant="tagline" />
      </header>
      <form className="card" onSubmit={handleLogin}>
        <Tab tab={tab} onChange={setTab} />
        <Text text="Email" />
        <Input
          text={email}
          placeholder="youremail@gmail.com"
          onChange={(e) => setEmail(e.target.value)}
          type="email"
        />
        <Text text="Password" />
        <Input
          text={Password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          isPassword={true}
        />
        <Button text="Log In" />
        {message ? <Text text={message} /> : null}
      </form>
    </main>
  );
}
