import { useEffect, useId, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiUser } from "react-icons/fi";
import { signup } from "../services/auth";
import AuthFields from "../components/AuthFields";
import InputField from "../components/InputField";
import Button from "../components/Button";
import ModalCloseButton from "../components/ModalCloseButton";
import { LuArrowRight } from "react-icons/lu";
import { validateForm } from "../utils/validateForm";

const MIN_PASSWORD_LENGTH = 6;
export default function Signup({ onClose, onSwitchMode }) {
  const navigate = useNavigate();
  const id = useId();
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordsVisible, setPasswordsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const errorTimeout = useRef(null);

  const isPasswordTooShort = password.length < MIN_PASSWORD_LENGTH;
  const passwordsMatch = password === confirmPassword;
  const isFormIncomplete =
    !firstName.trim() || !email.trim() || !password || !confirmPassword;

  const firstNameError =
    firstName.length > 0 && firstName.trim() === ""
      ? "Enter your first name."
      : "";

  useEffect(() => () => window.clearTimeout(errorTimeout.current), []);

  function showError(message) {
    setError(message);
    window.clearTimeout(errorTimeout.current);
    errorTimeout.current = window.setTimeout(() => setError(""), 4000);
  }

  function togglePasswords() {
    setPasswordsVisible((visible) => !visible);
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
    if (isPasswordTooShort) {
      showError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (!passwordsMatch) {
      showError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      await signup({
        email,
        first_name: firstName.trim(),
        password,
      });

      void navigate("/dashboard", { replace: true });
    } catch (requestError) {
      showError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative z-10 w-full max-w-4xl">
      <section
        aria-labelledby="signup-modal-title"
        className="relative grid max-h-[92vh] w-full overflow-hidden rounded-4xl border-2 border-primary bg-cream text-primary shadow-[10px_10px_0_rgba(23,63,59,0.22)] sm:grid-cols-[0.78fr_1.22fr]"
      >
        <div className="absolute right-4 top-4 z-30">
          <ModalCloseButton onClick={onClose} autoFocus />
        </div>
        <aside className="relative flex min-h-36 flex-col justify-between overflow-hidden bg-[#ffcf4a] p-6 text-primary sm:min-h-128 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl border-2 border-primary bg-cream font-display text-2xl shadow-[3px_3px_0_#173f3b]">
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
            <p className="inline-flex shrink-0 rounded-full border border-primary/20 bg-cream/65 px-2 py-1 font-detail text-[8px] uppercase tracking-[0.12em] text-primary/70 sm:px-2.5 sm:text-[9px] sm:tracking-[0.16em]">
              Start fresh
            </p>
            <p className="max-w-36 text-left font-subtitle text-xl font-semibold leading-[0.92] tracking-[-0.06em] sm:mt-4 sm:max-w-none sm:text-5xl">
              Care for
              <br />
              what you wear.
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
                Create account
              </p> */}
              <h1
                id="signup-modal-title"
                className="mt- font-subtitle text-4xl font-semibold leading-[0.94] tracking-[-0.06em] sm:text-5xl"
              >
                Create an account
              </h1>
              <p className="mt-1 text-sm leading-6 text-primary/65">
                Get started in a few steps.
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
            className="space-y-4"
          >
            <div className="space-y-3">
              <InputField
                id={`${id}-first-name`}
                htmlFor={`${id}-first-name`}
                name="firstName"
                type="text"
                autoComplete="given-name"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="First name"
                error={fieldErrors.firstName || firstNameError}
                icon={FiUser}
                required
              />

              <AuthFields
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                emailError={fieldErrors.email}
                passwordError={fieldErrors.password}
                passwordVisible={passwordsVisible}
                onTogglePassword={togglePasswords}
                isSignup
              />

              <InputField
                id={`${id}-confirm-password`}
                htmlFor={`${id}-confirm-password`}
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Confirm password"
                error={fieldErrors.confirmPassword}
                passwordVisible={passwordsVisible}
                showPasswordToggle={false}
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || isFormIncomplete}
              className="min-h-12 w-full gap-2 rounded-full border-2 border-primary bg-[#ff7a68] px-5 py-3 text-sm font-semibold text-primary shadow-[3px_3px_0_#173f3b] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Creating account…" : "Create account"}
              {!isSubmitting && <LuArrowRight size={17} aria-hidden="true" />}
            </Button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-1 border-t border-ash/80 pt-4 text-sm">
            <span className="text-primary/60">Already have an account?</span>
            <Button
              type="button"
              onClick={onSwitchMode}
              disabled={isSubmitting}
              className="font-medium text-primary underline underline-offset-4"
            >
              Sign in
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
