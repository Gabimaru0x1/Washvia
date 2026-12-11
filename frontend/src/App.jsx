import { Navigate, Routes, Route } from "react-router-dom";
import { Home, UserLanding } from "./pages";
import AccountPage from "./pages/AccountPage";
import WashesPage from "./pages/WashesPage";
import Dashboard from "./components/Dashboard/Dashboard";
import AdminLanding from "./pages/AdminLanding";
import AdminOrdersPage from "./components/Admin/AdminOrdersPage";
import AdminUsersPage from "./components/Admin/AdminUsersPage";
import NotFound from "./pages/NotFound";

const  App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<UserLanding />}>
        <Route index element={<Dashboard />} />
        <Route path="washes" element={<WashesPage />} />
        <Route path="account" element={<AccountPage />} />
      </Route>

      <Route path="/admin" element={<AdminLanding />}>
      <Route path="users" element={<AdminUsersPage />} />
      <Route index element={<Navigate to="washes" replace />} />
      <Route path="washes" element={<AdminOrdersPage />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
