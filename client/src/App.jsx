import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Doctors from "./pages/Doctors";
import Appointment from "./pages/Appointment";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Prescription from "./pages/Prescription";
import Privacy from "./pages/Privacy";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageDoctors from "./pages/admin/ManageDoctors";
import ManageBlogs from "./pages/admin/ManageBlogs";
import ViewAppointments from "./pages/admin/ViewAppointments";
import ViewPrescriptions from "./pages/admin/ViewPrescriptions";
import ViewContacts from "./pages/admin/ViewContacts";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/admin/login" replace />;
  return children;
}

function Layout() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdmin && <Navbar />}
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/prescription" element={<Prescription />} />
        <Route path="/privacy" element={<Privacy />} />

        {/* Admin routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/doctors" element={<ProtectedRoute><ManageDoctors /></ProtectedRoute>} />
        <Route path="/admin/blogs" element={<ProtectedRoute><ManageBlogs /></ProtectedRoute>} />
        <Route path="/admin/appointments" element={<ProtectedRoute><ViewAppointments /></ProtectedRoute>} />
        <Route path="/admin/prescriptions" element={<ProtectedRoute><ViewPrescriptions /></ProtectedRoute>} />
        <Route path="/admin/contacts" element={<ProtectedRoute><ViewContacts /></ProtectedRoute>} />
      </Routes>
      {!isAdmin && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <BrowserRouter>
          <Layout />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
