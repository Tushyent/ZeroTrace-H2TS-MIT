import { BrowserRouter, Routes, Route } from "react-router-dom";

import RoleSelect from "./RoleSelect";
import Apply from "./pages/visitor/Apply";
import AdminLogin from "./pages/admin/Login";
import SecurityLogin from "./pages/security/sLogin";
import Admin from "./pages/admin/Dashboard";
import GetQR from "./pages/visitor/GetQR";
import ScanQR from "./pages/security/ScanQR";
import Navbar from "./components/Navbar";
import MapView from "./MapView";

/* Layout with Navbar */
function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page (NO navbar) */}
        <Route path="/" element={<RoleSelect />} />

        {/* Admin login (NO navbar) */}
        <Route path="/login" element={<AdminLogin />} />

        {/* Visitor pages */}
        <Route
          path="/apply"
          element={
            <MainLayout>
              <Apply />
            </MainLayout>
          }
        />

        <Route
          path="/get-qr"
          element={
            <MainLayout>
              <GetQR />
            </MainLayout>
          }
        />

        {/* Admin dashboard */}
        <Route
          path="/admin"
          element={
            <MainLayout>
              <Admin />
            </MainLayout>
          }
        />

        {/* Security */}
        <Route
          path="/security-scan"
          element={
            <MainLayout>
              <ScanQR />
            </MainLayout>
          }
        />

        {/* Security */}
        <Route
          path="/sLogin"
          element={
            <MainLayout>
              <SecurityLogin />
            </MainLayout>
          }
        />



              <Route path="/map" element={<MapView />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
