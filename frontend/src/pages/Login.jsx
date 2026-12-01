import { useState } from "react";
import { login } from "../services/auth";
import AuthFields from "../components/AuthFields";
import Button from "../components/Button";
import { validateForm } from "../utils/validateForm";

export default function Login({ onClose, onSwitchMode }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const passwordError =
    password.length > 0 && password.length < 6
      ? "Password must be at least 6 characters."
      : "";

  function handleFormChange(event) {
    if (Object.keys(fieldErrors).length > 0) {
      setFieldErrors(validateForm(event.currentTarget));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    setError("");

    const nextFieldErrors = validateForm(event.currentTarget);
    setFieldErrors(nextFieldErrors);

    if (Object.keys(nextFieldErrors).length > 0 || passwordError) return;

    setIsSubmitting(true);

    try {
      await login({ email, password });
      window.location.assign("/dashboard");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="relative flex w-full max-w-md flex-col rounded-[1.75rem] border border-primary/10 bg-cream px-6 py-10 text-primary shadow-2xl sm:px-10">
      <Button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 gap-1 text-primary/55 transition-colors hover:text-primary"
      >
        <span className="text-xl" aria-hidden="true">×</span>
        <span className="font-detail text-[9px] uppercase tracking-[0.12em]">Close</span>
      </Button>

      <div className="mb-8 pr-14">
        <p className="font-detail text-[9px] uppercase tracking-[0.18em] text-primary/50">
          Washvia · Clothing care
        </p>
        <h1 className="mt-4 font-display text-5xl font-medium leading-none">
          Welcome back.
        </h1>
        <p className="mt-3 max-w-xs text-sm leading-6 text-primary/60">
          Sign in to arrange a pickup and follow your wash.
        </p>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-700">
          {error}
        </p>
      )}

      <form
        noValidate
        onSubmit={handleSubmit}
        onChange={handleFormChange}
        className="w-full"
      >
        <div className="mb-7 space-y-3">
          <AuthFields
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            emailError={fieldErrors.email}
            passwordError={fieldErrors.password || passwordError}
            variant="editorial"
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary px-4 py-3 text-cream transition-colors hover:bg-pine"
        >
          {isSubmitting ? "Logging in…" : "Log in"}
        </Button>

        <div className="mt-6 flex items-center justify-center gap-1">
          <p className="text-sm text-primary/55">New to Washvia?</p>
          <Button
            type="button"
            onClick={onSwitchMode}
            disabled={isSubmitting}
            className="text-sm text-primary underline underline-offset-4"
          >
            Create an account
          </Button>
        </div>
      </form>
    </section>
  );
}