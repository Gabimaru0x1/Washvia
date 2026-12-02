import { useEffect, useRef, useState } from "react";
import { login } from "../services/auth";
import AuthFields from "../components/AuthFields";
import Button from "../components/Button";
import { validateForm } from "../utils/validateForm";

 const Login = ({ onClose, onSwitchMode }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const errorTimeout = useRef(null);

  const passwordError =
    password.length > 0 && password.length < 6
      ? "Password must be at least 6 characters."
      : "";
  const isFormIncomplete = !email.trim() || !password;

  useEffect(
    () => () => window.clearTimeout(errorTimeout.current),
    [],
  );

  function showError(message) {
    setError(message);
    window.clearTimeout(errorTimeout.current);
    errorTimeout.current = window.setTimeout(() => setError(""), 4000);
  }

  function handleFormChange(event) {
    if (error) {
      setError("");
      window.clearTimeout(errorTimeout.current);
    }

    if (Object.keys(fieldErrors).length > 0) {
      setFieldErrors(validateForm(event.currentTarget));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    setError("");
    window.clearTimeout(errorTimeout.current);

    const nextFieldErrors = validateForm(event.currentTarget);
    setFieldErrors(nextFieldErrors);

    if (Object.keys(nextFieldErrors).length > 0) return;
    if (passwordError) {
      showError(passwordError);
      return;
    }

    setIsSubmitting(true);

    try {
      await login({ email, password });
      window.location.assign("/dashboard");
    } catch (requestError) {
      showError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative z-10 w-full max-w-md">
      <section
        aria-labelledby="login-modal-title"
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-2xl bg-cream p-7 text-primary shadow-2xl sm:p-7"
      >
        {error && (
          <p
            role="alert"
            className="absolute left-5 right-5 top-5 z-9999 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 shadow-lg sm:left-7 sm:right-7"
          >
            {error}
          </p>
        )}
        <div className="flex items-start justify-between gap-4  pb-5">
          <div>
            <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
              Washvia · Clothing care
            </p>
            <h1
              id="login-modal-title"
              className="mt-1 font-display text-3xl leading-none sm:text-4xl"
            >
              Welcome back.
            </h1>
            <p className="mt-3 max-w-xs text-sm leading-6 text-primary/60">
              Sign in to arrange a pickup and follow your wash.
            </p>
          </div>
          <Button
            type="button"
            onClick={onClose}
            autoFocus
            className="relative z-40 shrink-0 rounded-full px-3 py-1.5 text-xs text-primary transition-colors border border-ash hover:bg-primary hover:text-cream"
          >
            Close
          </Button>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          onChange={handleFormChange}
          className="mt-5 space-y-5"
        >
          <div className="space-y-3">
            <AuthFields
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              emailError={fieldErrors.email}
              passwordError={fieldErrors.password}
              variant="editorial"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || isFormIncomplete}
            className="min-h-11 w-full rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-pine disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Logging in…" : "Log in"}
          </Button>

          <div className="flex items-center justify-between pt-4">
            <Button
              type="button"
              title="Password recovery is not available yet"
              className="text-sm text-primary/55 underline underline-offset-4"
            >
              Forgot password?
            </Button>

            <Button
              type="button"
              onClick={onSwitchMode}
              disabled={isSubmitting}
              className="text-sm text-primary/90 underline underline-offset-4"
            >
              Create an account
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default Login;
