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
        className="grid max-h-[92vh] w-full overflow-hidden rounded-[1.75rem] border-2 border-primary bg-cream text-primary shadow-[8px_8px_0_rgba(23,63,59,0.2)] sm:grid-cols-[0.8fr_1.2fr]"
      >
        <aside className="relative flex min-h-28 flex-col justify-between overflow-hidden bg-[#ffcf4a] p-5 text-primary sm:min-h-80 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full border-2 border-primary/25 bg-[#fff8eb] font-display text-2xl">
              W
            </span>
            <span className="font-subtitle text-lg font-medium tracking-tight">
              washvia
            </span>
          </div>
          <div className="relative z-10">
            <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/65">
              A simpler routine
            </p>
            <p className="mt-2 font-display text-2xl leading-[0.95] sm:mt-3 sm:text-4xl">
              Care for
              <br />
              what you wear.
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
              <p className="font-detail text-[10px] uppercase tracking-widest text-primary/55 sm:hidden">
                Join Washvia
              </p>
              <h1
                id="signup-modal-title"
                className="mt-1 font-display text-3xl leading-none sm:text-4xl"
              >
                Create an account
              </h1>
              <p className="mt-2 text-sm text-primary/60">
                Get started in a few steps.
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
