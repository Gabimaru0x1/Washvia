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
    <div className="relative z-10 w-full max-w-4xl">
      <section
        aria-labelledby="login-modal-title"
        className="relative grid max-h-[92vh] w-full overflow-hidden rounded-4xl border-2 border-primary bg-cream text-primary shadow-[10px_10px_0_rgba(23,63,59,0.22)] sm:grid-cols-[0.78fr_1.22fr]"
      >
        <div className="absolute right-4 top-4 z-30">
          <ModalCloseButton onClick={onClose} autoFocus />
        </div>
        <aside className="relative flex min-h-36 flex-col justify-between overflow-hidden bg-[#72cfc1] p-6 text-primary sm:min-h-128 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl border-2 border-primary bg-[#ffcf4a] font-display text-2xl shadow-[3px_3px_0_#173f3b]">
              W
            </span>
            <span>
              <span className="block font-subtitle text-lg font-semibold leading-none tracking-tight">
                washvia
              </span>
              <span className="mt-1 block font-detail text-[9px] uppercase tracking-[0.18em] text-primary/55">
                garment care
              </span>
            </span>
          </div>
          <div className="relative z-10 flex flex-row-reverse items-end justify-between gap-2 sm:block">
            <p className="inline-flex shrink-0 rounded-full border border-primary/20 bg-cream/55 px-2 py-1 font-detail text-[8px] uppercase tracking-[0.12em] text-primary/70 sm:px-2.5 sm:text-[9px] sm:tracking-[0.16em]">
              Your Washvia account
            </p>
            <p className="max-w-36 text-left font-subtitle text-xl font-semibold leading-[0.92] tracking-[-0.06em] sm:mt-4 sm:max-w-none sm:text-5xl">
              More room
              <br />
              for your day.
            </p>
          </div>
          <span
            aria-hidden="true"
            className="absolute -bottom-24 -right-20 size-64 rounded-full border-2 border-primary/15"
          />
          <span
            aria-hidden="true"
            className="absolute -bottom-12 -right-12 size-44 rounded-full border-2 border-primary/15"
          />
        </aside>

        <div className="max-h-[calc(92vh-9rem)] overflow-y-auto bg-white/45 p-6 sm:max-h-[92vh] sm:p-10">
          <div className="relative mb-7 flex items-start justify-between gap-4 sm:mb-9">
            <div>
              {/* <p className="font-detail text-[9px] uppercase tracking-[0.18em] text-primary/55">
                Sign in
              </p> */}
              <h1
                id="login-modal-title"
                className="mt- font-subtitle text-4xl font-semibold leading-[0.94] tracking-[-0.06em] sm:text-5xl"
              >
                Welcome back
              </h1>
              <p className="mt-1 max-w-xs text-sm leading-6 text-primary/65">
                Sign in to manage your washes.
              </p>
            </div>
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
            className="space-y-6"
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
