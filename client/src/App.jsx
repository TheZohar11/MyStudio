import { Route, Routes } from "react-router-dom";
import "./App.css";
import Landing from "./screens/Landing/Landing";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
      </Routes>
    </>
  );
}

export default App;
