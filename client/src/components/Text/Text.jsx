import "./Text.css";

export default function Text({ text, variant }) {
  return (
    <div className={variant ? `text ${variant}` : "text"}>
      <p>{text}</p>
    </div>
  );
}
