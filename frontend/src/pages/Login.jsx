import { useEffect, useRef, useState } from "react";
import { login } from "../services/auth";
import AuthFields from "../components/AuthFields";
import Button from "../components/Button";
import ModalCloseButton from "../components/ModalCloseButton";
import { LuArrowRight } from "react-icons/lu";
import { getWhatsAppHref } from "../components/Home/constants";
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
    <div className="relative z-10 w-full max-w-3xl">
      <section
        aria-labelledby="login-modal-title"
        className="grid max-h-[92vh] w-full overflow-hidden rounded-[1.75rem] border-2 border-primary bg-cream text-primary shadow-[8px_8px_0_rgba(23,63,59,0.2)] sm:grid-cols-[0.85fr_1.15fr]"
      >
        <aside className="relative flex min-h-28 flex-col justify-between overflow-hidden bg-[#72cfc1] p-5 text-primary sm:min-h-80 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full border-2 border-primary/25 bg-[#ffcf4a] font-display text-2xl">
              W
            </span>
            <span className="font-subtitle text-lg font-medium tracking-tight">
              washvia
            </span>
          </div>
          <div className="relative z-10">
            <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/65">
              Clothing care
            </p>
            <p className="mt-2 font-display text-2xl leading-[0.95] sm:mt-3 sm:text-4xl">
              More room
              <br />
              for your day.
            </p>
          </div>
          <span
            aria-hidden="true"
            className="absolute -bottom-20 -right-20 size-56 rounded-full border-2 border-primary/10"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-12 -right-12 size-40 rounded-full border-2 border-primary/10"
          />
        </aside>

        <div className="max-h-[calc(92vh-7rem)] overflow-y-auto p-5 sm:max-h-[92vh] sm:p-8">
          <div className="relative mb-7 flex items-start justify-between gap-4 sm:mb-10">
            <div>
              <p className="font-detail text-[10px] uppercase tracking-[0.16em] text-primary/55 sm:hidden">
                Washvia account
              </p>
              <h1
                id="login-modal-title"
                className="mt-1 font-display text-3xl leading-none sm:text-4xl"
              >
                Welcome back
              </h1>
              <p className="mt-3 max-w-xs text-sm leading-6 text-primary/60">
                Sign in to manage your washes.
              </p>
            </div>
            <ModalCloseButton onClick={onClose} autoFocus />
            {error && (
              <p
                role="alert"
                className="absolute left-0 right-0 top-full z-20 mt-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs text-red-800 shadow-sm"
              >
                {error}
              </p>
            )}
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            onChange={handleFormChange}
            className="space-y-5"
          >
            <div className="space-y-4">
              <AuthFields
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                emailError={fieldErrors.email}
                passwordError={fieldErrors.password}
              />
              <details className="group text-sm">
                <summary className="w-fit cursor-pointer list-none text-primary/65 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
                  Forgot password?
                </summary>
                <div className="mt-3 rounded-xl border border-ash bg-white/70 px-4 py-3">
                  <p className="text-sm text-primary/70">
                    Password reset links aren’t available yet.
                  </p>
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4"
                  >
                    Contact us on WhatsApp
                    <LuArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </details>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || isFormIncomplete}
              className="min-h-12 w-full gap-2 rounded-full border-2 border-primary bg-[#ff7a68] px-5 py-3 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Signing in…" : "Sign in"}
              {!isSubmitting && <LuArrowRight size={17} aria-hidden="true" />}
            </Button>

            <div className="flex flex-wrap items-center justify-center gap-1 border-t border-ash/80 pt-4 text-sm">
              <span className="text-primary/60">New to Washvia?</span>
              <Button
                type="button"
                onClick={onSwitchMode}
                disabled={isSubmitting}
                className="font-medium text-primary underline underline-offset-4"
              >
                Create an account
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Login;
