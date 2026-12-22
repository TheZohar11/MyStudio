import { useState } from "react";
import TextLarge from "../../components/TextLarge/TextLarge";
import Text from "../../components/Text/Text";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import lotus from "../../components/SVG/lotus-2-svgrepo-com.svg";
import "./Landing.css";

export default function Landing() {
  const [email, setEmail] = useState("");
  const [Password, setPassword] = useState("");

  return (
    <main className="landing">
      <header className="header">
        <img className="lotus" src={lotus} alt="" />
        <TextLarge text="Yael's Yoga Studio" />
      </header>
      <div className="card">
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
        />
        <Button text="Log In" />
      </div>
    </main>
  );
}
