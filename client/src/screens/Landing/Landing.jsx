import { useState } from "react";
import TextLarge from "../../components/TextLarge/TextLarge";
import Text from "../../components/Text/Text";

export default function Landing() {
  const [email, setEmail] = useState("");

  return (
    <div className="main-div">
      <TextLarge text="Yael's Yoga Studio" />
      <Text text="email" />
      <input
        value={email}
        placeholder="youremail@gmail.com"
        onChange={(e) => setEmail(e.target.value)}
        type="email"
      />
    </div>
  );
}
