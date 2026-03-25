// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import POS from "./pages/POS";
import Inventory from "./pages/Inventory";
import Categories from "./pages/Categories";
import { CloseBox } from "./pages/Finance/CloseBox";
import { useAuthStore } from "./store/useAuthStore";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Landing from "./pages/Landing"; // NUEVO
import Suppliers from "./pages/Suppliers";
import Staff from "./pages/Staff";
import Settings from "./pages/Settings";
import FinanceReports from "./pages/Finance/FinanceReports";
import SalesHistory from "./pages/Finance/SalesHistory";
import MasterDashboard from "./pages/Admin/MasterDashboard";

// PROTECTOR: Solo para dueños de un negocio (ADMIN) o dueños de plataforma (SUPER_ADMIN)
const AdminRoute = ({ children }) => {
  const { user } = useAuthStore();
  const hasAccess = user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";
  return hasAccess ? children : <Navigate to="/pos" />;
};

// PROTECTOR: Solo para vos (SUPER_ADMIN / DUEÑO DEL SAAS)
const SuperAdminRoute = ({ children }) => {
  const { user } = useAuthStore();
  return user?.role === "SUPER_ADMIN" ? children : <Navigate to="/" />;
};

function App() {
  const { isAuthenticated, user } = useAuthStore();

  return (
    <BrowserRouter>
      <Routes>
        {/* --- RUTAS PÚBLICAS FUERA DEL SIDEBAR --- */}
        <Route
          path="/"
          element={
            !isAuthenticated ? (
              <Landing /> /* Visitante: Ve la landing page */
            ) : (
              /* Usuario logueado: Redirigimos a su Dashboard correspondiente */
              <Navigate
                to={
                  user?.role === "SUPER_ADMIN"
                    ? "/master-panel"
                    : user?.role === "ADMIN"
                      ? "/dashboard"
                      : "/pos"
                }
              />
            )
          }
        />

        <Route
          path="/login"
          element={!isAuthenticated ? <Login /> : <Navigate to="/" />}
        />

        <Route
          path="/register"
          element={!isAuthenticated ? <Register /> : <Navigate to="/" />}
        />

        {/* --- ÁREA PRIVADA (CON SIDEBAR Y LAYOUT) --- */}
        <Route
          path="/*"
          element={
            isAuthenticated ? (
              <div className="flex bg-[#f4f7f9] min-h-screen w-full overflow-hidden text-slate-700">
                <Sidebar />
                <main className="flex-1 h-screen overflow-y-auto overflow-x-hidden p-6">
                  <Routes>
                    {/* MASTER PANEL (SOLO SUPER ADMIN) */}
                    <Route
                      path="/master-panel"
                      element={
                        <SuperAdminRoute>
                          <MasterDashboard />
                        </SuperAdminRoute>
                      }
                    />

                    {/* DASHBOARD ANALYTICS (ADMIN) */}
                    {/* Nota: He movido Dashboard a /dashboard para no chocar con la Landing en / */}
                    <Route
                      path="/dashboard"
                      element={
                        <AdminRoute>
                          <Dashboard />
                        </AdminRoute>
                      }
                    />

                    <Route
                      path="/inventory"
                      element={
                        <AdminRoute>
                          <Inventory />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="/categories"
                      element={
                        <AdminRoute>
                          <Categories />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="/finance"
                      element={
                        <AdminRoute>
                          <FinanceReports />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="/finance/sales"
                      element={
                        <AdminRoute>
                          <SalesHistory />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="/staff"
                      element={
                        <AdminRoute>
                          <Staff />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="/settings"
                      element={
                        <AdminRoute>
                          <Settings />
                        </AdminRoute>
                      }
                    />
                    <Route
                      path="/suppliers"
                      element={
                        <AdminRoute>
                          <Suppliers />
                        </AdminRoute>
                      }
                    />

                    {/* ÁREA OPERATIVA (TODOS LOS LOGUEADOS) */}
                    <Route path="/pos" element={<POS />} />
                    <Route path="/finance/close" element={<CloseBox />} />

                    {/* REDIRECCIÓN SEGÚN ROL SI LA RUTA NO EXISTE */}
                    <Route
                      path="*"
                      element={
                        <Navigate
                          to={
                            user?.role === "SUPER_ADMIN"
                              ? "/master-panel"
                              : user?.role === "ADMIN"
                                ? "/dashboard"
                                : "/pos"
                          }
                        />
                      }
                    />
                  </Routes>
                </main>
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
