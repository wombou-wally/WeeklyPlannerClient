import { useState, useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Logout, Me, type user as User } from "./assets/api";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Me()
      .then((data) => setUser(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return null;
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          user ? (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
              <div className="flex flex-col items-center gap-4">
                <h1 className="text-2xl font-bold">Welcome, {user.firstName}</h1>
                <button
                  className="bg-amber-400 rounded-2xl px-4 py-2"
                  onClick={async () => {
                    await Logout();
                    setUser(null);
                  }}
                >
                  Log out
                </button>
              </div>
            </div>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/login"
        element={
          user ? <Navigate to="/" replace /> : <LoginPage onSuccess={setUser} />
        }
      />
      <Route
        path="/register"
        element={
          user ? (
            <Navigate to="/" replace />
          ) : (
            <RegisterPage onSuccess={setUser} />
          )
        }
      />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
