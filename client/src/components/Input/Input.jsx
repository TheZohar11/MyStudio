import { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import "./input.css";

export default function Input({
  text,
  placeholder,
  onChange,
  type,
  isPassword,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="field">
      <input
        value={text}
        placeholder={placeholder}
        onChange={onChange}
        type={isPassword && visible ? "text" : type}
      />
      {isPassword ? (
        <button
          className="eye"
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((shown) => !shown)}
        >
          {visible ? <IoMdEyeOff /> : <IoMdEye />}
        </button>
      ) : null}
    </div>
  );
}
