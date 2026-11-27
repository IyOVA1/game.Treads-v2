import { FormEvent, useState } from "react";
import { useAccountStore } from "../../store/accountStore";
import "./AuthScreen.css";

export function AuthScreen() {
  const authPhase = useAccountStore((s) => s.authPhase);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const {
    error,
    setError,
    login,
    register,
    continueAsGuest,
    loading,
    resetPassword,
    updatePassword,
  } = useAccountStore();

  if (authPhase === "reset") {
    const submitNew = async (e: FormEvent) => {
      e.preventDefault();
      setError("");
      if (password !== password2) {
        setError("Passwords do not match");
        return;
      }
      await updatePassword(password);
    };

    return (
      <div className="auth-screen">
        <div className="auth-card">
          <h1>Treads</h1>
          <p className="tagline">Set a new password</p>
          <p className="auth-hint" style={{ marginBottom: 12 }}>
            You opened a recovery link. Choose a new password for your account.
          </p>
          <form onSubmit={submitNew}>
            <label>
              New password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                placeholder="min 6 characters"
                required
              />
            </label>
            <label>
              Confirm password
              <input
                type="password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                autoComplete="new-password"
                required
              />
            </label>
            {error && <p className="auth-error">{error}</p>}
            <button type="submit" className="auth-primary" disabled={loading}>
              {loading ? "Please wait…" : "Save new password"}
            </button>
          </form>
          <p className="auth-hint" style={{ marginTop: 12 }}>
            iyova1 · slate.interactive
          </p>
        </div>
      </div>
    );
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (mode === "login") await login(email, password);
    else await register(email, password);
  };

  const guest = () => {
    setError("");
    continueAsGuest();
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <h1>Treads</h1>
        <p className="tagline">Modular tank combat</p>
        <p className="tagline" style={{ opacity: 0.6, fontSize: 12 }}>
          iyova1 · slate.interactive
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={mode === "login" ? "active" : ""}
            onClick={() => {
              setMode("login");
              setError("");
            }}
          >
            Log in
          </button>
          <button
            type="button"
            className={mode === "register" ? "active" : ""}
            onClick={() => {
              setMode("register");
              setError("");
            }}
          >
            Create account
          </button>
        </div>

        <form onSubmit={submit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              placeholder="you@email.com"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              placeholder={mode === "register" ? "min 6 characters" : ""}
              required
            />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button type="submit" className="auth-primary" disabled={loading}>
            {loading ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
          </button>
        </form>

        {mode === "login" && (
          <button
            type="button"
            className="auth-guest"
            style={{ marginTop: 8, opacity: 0.85 }}
            onClick={async () => {
              if (!email.trim()) {
                setError("Enter your email above, then click Forgot password");
                return;
              }
              const ok = await resetPassword(email);
              if (ok) setError("Password reset email sent (check inbox)");
            }}
          >
            Forgot password?
          </button>
        )}
        <button type="button" className="auth-guest" onClick={guest}>
          Continue as Guest
        </button>
        <p className="auth-hint">
          Guest progress stays on this device only. Accounts sync via Supabase.
        </p>
      </div>
    </div>
  );
}
