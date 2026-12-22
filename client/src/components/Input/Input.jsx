import "./input.css";

export default function Input({ text, placeholder, onChange, type }) {
  return (
    <input
      value={text}
      placeholder={placeholder}
      onChange={onChange}
      type={type}
    />
  );
}
