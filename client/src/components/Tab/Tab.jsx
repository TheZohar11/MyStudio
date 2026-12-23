import "./Tab.css";

export default function Tab({ tab, onChange }) {
  return (
    <div className="divider">
      <button
        type="button"
        className={tab === "login" ? "tab-active" : "tab"}
        onClick={() => onChange("login")}
      >
        Log In
      </button>
      <button
        type="button"
        className={tab === "register" ? "tab-active" : "tab"}
        onClick={() => onChange("register")}
      >
        Register
      </button>
    </div>
  );
}
