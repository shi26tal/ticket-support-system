import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

import Logo from "../../assets/servora.jpeg";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { registerUser } from "../../services/authService";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.username.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert("Please fill in all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (formData.password.length < 8) {
      alert("Password must be at least 8 characters long");
      return;
    }

    const registerData = {
      name: formData.name,
      email: formData.email,
      username: formData.username,
      password: formData.password,
    };

    try {
      const response = await registerUser(registerData);

      console.log("Register success", response);
      alert("Account created successfully");

      setFormData({
        name: "",
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
      });

      setShowPassword(false);
      setShowConfirmPassword(false);

      navigate("/login", {
        state: {
          successMessage: "Account created successfully! Please sign in.",
        },
      });
    } catch (error) {
      console.error("Registration failed", error);
      alert("Registration failed. PLease try again");
    }
  };

  return (
    <div className="min-h-screen bg-background p-2">
      <div className="grid min-h-[calc(100vh-1rem)] grid-cols-1 overflow-hidden rounded-xl border border-border bg-background shadow-lg">
        {/* Right registration panel */}
        <main className="flex min-h-full items-center justify-center bg-background px-4 py-10 sm:px-8">
          <div className="flex w-full max-w-md flex-col gap-6 rounded-xl border border-border bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg">
                <img
                  src={Logo}
                  alt="Servora logo"
                  className="h-full w-full object-cover"
                />
              </div>

              <span className="text-lg font-semibold text-heading">
                Servora
              </span>
            </div>

            {/* Heading */}
            <header className="flex flex-col gap-1">
              <h2 className="text-2xl font-semibold tracking-tight text-heading">
                Create your account
              </h2>

              <p className="text-sm text-status-closed">
                Get started with your Servora workspace.
              </p>
            </header>

            {/* Registration form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input
                id="name"
                label="Full name"
                type="text"
                autoComplete="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
              <Input
                id="username"
                label="Username"
                type="text"
                autoComplete="username"
                placeholder="Choose a username"
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
              />
              <Input
                id="email"
                label="Email address"
                type="email"
                autoComplete="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />

              <Input
                id="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Create a password"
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

              <Input
                id="confirmPassword"
                label="Confirm password"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Enter your password again"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                    className="rounded p-1 text-status-closed hover:text-heading"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                }
              />

              <Button type="submit" variant="primary" className="w-full">
                Create account
              </Button>
            </form>

            {/* Login link */}
            <div className="border-t border-border pt-4 text-center">
              <p className="text-sm text-body">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-medium text-brand-dark hover:text-brand"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default RegisterPage;
