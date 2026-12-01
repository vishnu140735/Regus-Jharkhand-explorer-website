import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { photos } from "@/data/places";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { register } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setIsLoading(true);
    try {
      await register(formData.name, formData.email, formData.password);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create the account.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <div className="relative hidden min-h-screen lg:block">
        <img src={photos.falls} alt="A Jharkhand waterfall" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-white/70">Join Regus</p>
          <h1 className="mt-3 text-5xl font-medium tracking-tight">Save the places you want to see.</h1>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-24">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
          <button
            onClick={() => navigate("/")}
            className="mb-10 inline-flex items-center gap-2 text-sm text-muted-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </button>
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Create account</p>
          <h2 className="mt-2 text-4xl font-medium tracking-tight">Start with your name</h2>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {[
              { id: "name", label: "Full name", type: "text", placeholder: "Your name" },
              { id: "email", label: "Email", type: "email", placeholder: "you@email.com" },
            ].map((field) => (
              <label key={field.id} className="block text-sm">
                {field.label}
                <input
                  type={field.type}
                  required
                  value={formData[field.id as "name" | "email"]}
                  onChange={(e) => setFormData((current) => ({ ...current, [field.id]: e.target.value }))}
                  placeholder={field.placeholder}
                  className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-foreground"
                />
              </label>
            ))}

            <label className="block text-sm">
              Password
              <span className="relative mt-2 block">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={formData.password}
                  onChange={(e) => setFormData((current) => ({ ...current, password: e.target.value }))}
                  placeholder="At least 6 characters"
                  className="w-full border-b border-border bg-transparent py-2 pr-10 outline-none focus:border-foreground"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-0 top-2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>

            <label className="block text-sm">
              Confirm password
              <input
                type={showPassword ? "text" : "password"}
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData((current) => ({ ...current, confirmPassword: e.target.value }))}
                placeholder="Repeat the password"
                className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-foreground"
              />
            </label>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full bg-foreground py-3 text-sm text-background disabled:opacity-60"
            >
              {isLoading ? "Creating…" : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-sm text-muted-foreground">
            Already have an account?{" "}
            <button onClick={() => navigate("/login")} className="text-foreground underline-offset-4 hover:underline">
              Sign in
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
