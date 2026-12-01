import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { photos } from "@/data/places";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-2">
      <div className="relative hidden min-h-screen lg:block">
        <img src={photos.sunset} alt="Netarhat light" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-white/70">Welcome back</p>
          <h1 className="mt-3 text-5xl font-medium tracking-tight">The road is still there.</h1>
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
          <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">Sign in</p>
          <h2 className="mt-2 text-4xl font-medium tracking-tight">Continue your trip</h2>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block text-sm">
              Email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="mt-2 w-full border-b border-border bg-transparent py-2 outline-none focus:border-foreground"
              />
            </label>
            <label className="block text-sm">
              Password
              <span className="relative mt-2 block">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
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

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full bg-foreground py-3 text-sm text-background disabled:opacity-60"
            >
              {isLoading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-sm text-muted-foreground">
            New here?{" "}
            <button onClick={() => navigate("/register")} className="text-foreground underline-offset-4 hover:underline">
              Create an account
            </button>
          </p>
          <button
            type="button"
            onClick={() => {
              setEmail("traveler@regus.in");
              setPassword("explore");
            }}
            className="mt-4 text-left text-xs text-muted-foreground"
          >
            Use the guest account: traveler@regus.in / explore
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
