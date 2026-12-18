import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const DashboardPage = () => {
  const auth = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <h1 className="text-2xl font-semibold">
        Welcome, {auth?.user?.name}!
      </h1>

      <p className="mt-2 text-slate-600">
        Welcome to your Servora dashboard.
      </p>

      <p className="mt-4 text-sm text-slate-500">
        Role: {auth?.user?.role}
      </p>
    </div>
  );
};

export default DashboardPage;