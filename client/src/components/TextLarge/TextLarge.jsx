import "./TextLarge.css";

export default function TextLarge({ color, size, text }) {
  return (
    <div className="text-large">
      <h2 style={{ fontSize: size, color }}>{text}</h2>
    </div>
  );
}
