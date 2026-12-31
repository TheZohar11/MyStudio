import { Route, Routes } from "react-router-dom";
import "./App.css";
import Landing from "./screens/Landing/Landing";
import Home from "./screens/Home/Home";
import Profile from "./screens/Profile/Profile";
import Classes from "./screens/Classes/Classes";
import AppLayout from "./components/AppLayout/AppLayout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route element={<AppLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/schedule" element={<Classes />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default App;
