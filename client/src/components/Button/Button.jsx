import "./Button.css";

export default function Button({ text, onClick, type = "submit" }) {
  return (
    <button className="primary" type={type} onClick={onClick}>
      {text}
    </button>
  );
}
