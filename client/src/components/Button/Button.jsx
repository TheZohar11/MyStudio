import "./Button.css";

export default function Button({ text, onClick }) {
  return (
    <button className="primary" type="button" onClick={onClick}>
      {text}
    </button>
  );
}
