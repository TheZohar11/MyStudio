import "./Img.css";

export default function Img({ src, alt = "", className, size }) {
  const classes = ["img", className].filter(Boolean).join(" ");
  return <img className={classes} src={src} alt={alt} size={size} />;
}
