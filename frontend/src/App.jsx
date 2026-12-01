import { Routes, Route } from "react-router-dom";
import { Home, UserLanding } from "./pages"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<UserLanding />} />
    </Routes>
  );
}

export default App;
