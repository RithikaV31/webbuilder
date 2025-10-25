import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { BuilderProvider } from "./contexts/BuilderContext";
import { AnalyticsProvider } from "./contexts/AnalyticsContext";
import Login from "./components/Login";
import AdminPanel from "./components/AdminPanel";
import UserView from "./components/UserView";
import ProtectedRoute from "./components/ProtectedRoute";
const AppContent: React.FC = () => {
  return (
    <AnalyticsProvider>
      <BuilderProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute requireAdmin>
                <AdminPanel />
              </ProtectedRoute>
            }
          />
          <Route path="/*" element={<UserView />} />
        </Routes>
      </BuilderProvider>
    </AnalyticsProvider>
  );
};
function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
export default App;