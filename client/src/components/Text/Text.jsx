import "./Text.css";

export default function Text({ text, variant, size }) {
  return (
    <div className={variant ? `text ${variant}` : "text"}>
      <p style={{ fontSize: size }}>{text}</p>
    </div>
  );
}
