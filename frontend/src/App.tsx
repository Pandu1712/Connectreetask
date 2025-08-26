import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedCard'";
import AdminDashboard from "./pages/AdminDashboard";
import ManagerDashboard from "./pages/ManagerDetails";
import UserDashboard from "./pages/UserDetails";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Example from "./pages/SampleDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/ex" element={<Example token={""}/>} />

        <Route path="/footer" element={<Footer />} />
        
        <Route path="/header" element={<Navbar />} />

        {/* Default route - when user visits "/" */}
        <Route path="/" element={<Login />} />

        {/* Other routes */}
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manager"
          element={
            <ProtectedRoute allowedRoles={["Manager"]}>
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRoles={["User", "Manager", "Admin"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
