import { useState } from "react";
import { useNavigate } from "react-router-dom";
import TextLarge from "../../components/TextLarge/TextLarge";
import Text from "../../components/Text/Text";
import Input from "../../components/Input/Input";
import Button from "../../components/Button/Button";
import Img from "../../components/Img/Img";
import lotus from "../../components/SVG/lotus-2-svgrepo-com.svg";
import Tab from "../../components/Tab/Tab";
import { login, register } from "../../api";
import "./Landing.css";

export default function Landing() {
  const [email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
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
  async function handleRegister(event) {
    event.preventDefault();
    setMessage("");
    try {
      const result = await register(
        email,
        Password,
        phoneNumber,
        firstName,
        lastName,
      );
      if (!result.ok) {
        setMessage(result.data?.error || "Register failed");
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
        <Img className="lotus" src={lotus} alt="" />
        <TextLarge text="Yael's Yoga Studio" />
        <Text text="Find your flow. Book your mat." variant="tagline" />
      </header>
      <form
        className="card"
        onSubmit={tab === "login" ? handleLogin : handleRegister}
      >
        <Tab tab={tab} onChange={setTab} />
        {tab === "register" && (
          <div className="register-feilds">
            <div className="firstName">
              <Text text="First Name" />
              <Input
                text={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                type="text"
              />
            </div>
            <div className="lastName">
              <Text text="Last Name" />
              <Input
                text={lastName}
                onChange={(e) => setLastName(e.target.value)}
                type="text"
              />
            </div>
          </div>
        )}
        <Text text="Email" />
        <Input
          text={email}
          placeholder="youremail@gmail.com"
          onChange={(e) => setEmail(e.target.value)}
          type="email"
        />
        {tab === "register" && (
          <div>
            <Text text="Phone Number" />
            <Input
              text={phoneNumber}
              placeholder="054- 2233445"
              onChange={(e) => setPhoneNumber(e.target.value)}
              type="tel"
            />
          </div>
        )}
        <Text text="Password" />
        <Input
          text={Password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          isPassword={true}
        />
        <Button text={tab === "login" ? "Log In" : "Create Account"} />
        {message ? <Text text={message} /> : null}
      </form>
    </main>
  );
}
