import { Route, Routes } from "react-router-dom";
import "./App.css";
import Landing from "./screens/Landing/Landing";
import Home from "./screens/Home/Home";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
