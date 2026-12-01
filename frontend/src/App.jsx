import { Routes, Route } from "react-router-dom";
import { Home, UserLanding } from "./pages";
import AccountPage from "./pages/AccountPage";
import WashesPage from "./pages/WashesPage";
import Dashboard from "./components/Dashboard/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<UserLanding />}>
        <Route index element={<Dashboard />} />
        <Route path="washes" element={<WashesPage />} />
        <Route path="account" element={<AccountPage />} />
      </Route>
    </Routes>
  );
}

export default App;
