
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";

const App = () => {
  return (
    <Routes>
      <Route
        path="/agent/dashboard"
        element={
          <div className="flex min-h-screen">
            <Sidebar
              role="agent"
              onLogout={() => console.log("logout clicked")}
            />

            <main className="flex-1 p-8">
              <h1 className="text-2xl font-bold">
                Agent Dashboard
              </h1>
            </main>
          </div>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/agent/dashboard" replace />}
      />
    </Routes>
  );
};

export default App;
