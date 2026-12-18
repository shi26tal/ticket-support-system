import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import Logo from "../../assets/servora.jpeg";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { loginUser } from "../../services/authService";

const LoginPage = () => {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const location = useLocation();

  const successMessage = location.state?.successMessage;

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.username.trim() || !formData.password) {
      alert("Please enter your username and password");
      return;
    }

    try {
      const response = await loginUser(formData);

       auth?.login(response.user, response.accessToken);

      console.log("Login successful:", response.user);

      navigate("/dashboard")
    } catch (error) {
      console.error("Login failed:", error);
      alert("Login failed. Please check your credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] p-2">
      <div className="grid min-h-[calc(100vh-1rem)] grid-cols-1 overflow-hidden rounded-xl border border-border bg-background shadow-lg lg:grid-cols-2">
        {/* Left branding panel */}
        <section className="hidden min-h-full flex-col bg-brand-dark p-8 text-white sm:p-10 lg:flex xl:p-12">
          {/* Logo */}
          <div className="flex w-full items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg">
              <img
                src={Logo}
                alt="Servora logo"
                className="h-full w-full object-cover"
              />
            </div>

            <span className="text-xl font-semibold">Servora</span>
          </div>

          {/* Main branding content */}
          <div className="my-auto flex w-full flex-col gap-6 py-10">
            {/* Illustration */}

            {/* Branding text */}
            <div className="flex flex-col gap-3">
              <h1 className="text-2xl font-semibold leading-12 xl:text-5xl">
                Every customer request,
                <br />
                resolved with clarity.
              </h1>

              <p className="text-base leading-6 text-brand-soft">
                Manage customer requests, track support tickets, and keep your
                team organized, all in one place.
              </p>
            </div>
          </div>
        </section>

        {/* Right login panel */}
        <main className="flex min-h-full items-center justify-center bg-background px-4 py-10 sm:px-8">
          <div className="flex w-full max-w-md flex-col gap-6 rounded-xl border border-border bg-white p-6 shadow-sm sm:p-8">
            {/* Mobile branding */}
            <div className="flex items-center gap-2 lg:hidden">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
                <img src={Logo} alt="servora logo" className="rounded-lg" />
              </div>

              <span className="text-lg font-semibold text-heading">
                Servora
              </span>
            </div>

            {/* Heading */}
            <header className="flex flex-col gap-1">
              <h2 className="text-2xl font-semibold tracking-tight text-heading">
                Sign in to Servora
              </h2>

              <p className="text-sm text-status-closed">
                Enter your workspace username and password to continue.
              </p>
            </header>

            {successMessage && (
              <div
                role="status"
                className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3"
              >
                <p className="text-sm font-medium text-emerald-700">
                  {successMessage}
                </p>
              </div>
            )}

            {/* Error banner */}
            <div
              hidden
              role="alert"
              className="flex items-start gap-2 rounded-md border border-[#EF4444] bg-[#FEE2E2] px-4 py-3"
            >
              <AlertCircle
                size={18}
                className="mt-0.5 shrink-0 text-[#B91C1C]"
              />

              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-[#B91C1C]">
                  Invalid credentials
                </span>

                <span className="text-xs text-[#B91C1C]">
                  The username or password you entered does not match our
                  records.
                </span>
              </div>
            </div>

            {/* Login form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Username */}
              <Input
                id="username"
                label="Username"
                type="text"
                autoComplete="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
              />

              {/* Password */}
              <Input
                id="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="rounded p-1 text-status-closed hover:text-heading"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              {/* Remember me and forgot password */}
              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-border text-brand focus:ring-brand"
                  />

                  <span className="text-sm text-body">Remember me</span>
                </label>

                <Link
                  to="/forgot-password"
                  className="text-[13px] font-medium text-brand hover:text-[#115E59]"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full"
              >
                Sign in
              </Button>
            </form>

            {/* Create account */}
            <div className="border-t border-border pt-4 text-center">
              <p className="text-sm text-body">
                New to Servora?{" "}
                <Link
                  to="/register"
                  className="font-medium text-brand-dark hover:text-[#115E59]"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LoginPage;
