import { useEffect, useId, useRef, useState } from "react";
import { FiUser } from "react-icons/fi";
import { signup } from "../services/auth";
import AuthFields from "../components/AuthFields";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { validateForm } from "../utils/validateForm";

const MIN_PASSWORD_LENGTH = 6;
export default function Signup({ onClose, onSwitchMode }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordsVisible, setPasswordsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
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

    if (isSubmitting || success) return;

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

      setPassword("");
      setConfirmPassword("");
      setSuccess("Account created. You can now log in.");
    } catch (requestError) {
      showError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative z-10 w-full max-w-lg">
      <section
        aria-labelledby="signup-modal-title"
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
        <div className="flex items-start justify-between gap-4 pb-3">
          <div>
            <p className="font-detail text-[10px] uppercase tracking-[0.18em] text-primary/55">
              Join the Washvia routine
            </p>
            <h1
              id="signup-modal-title"
              className="mt-1 font-display text-3xl leading-none sm:text-4xl"
            >
              Make room in your day.
            </h1>
            <p className="mt-2 max-w-sm text-sm leading-5 text-primary/60">
              A few details to get your clothing care started.
            </p>
          </div>
          <Button
            type="button"
            onClick={onClose}
            autoFocus
            className="relative z-40 shrink-0 rounded-full border border-ash px-3 py-1.5 text-xs text-primary transition-colors hover:bg-primary hover:text-cream"
          >
            Close
          </Button>
        </div>

        {success ? (
          <output className="mt-5 block rounded-xl bg-[#dce4d8] px-4 py-3 text-sm text-primary">
            {success}
          </output>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            onChange={handleFormChange}
            className="mt-3 space-y-3"
          >
            <div className="space-y-2">
              <InputField
                id={`${id}-first-name`}
                htmlFor={`${id}-first-name`}
                name="firstName"
                type="text"
                autoComplete="text"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="First name"
                error={fieldErrors.firstName || firstNameError}
                icon={FiUser}
                className="py-3!"
                variant="editorial"
                required
              />

              <AuthFields
                email={email}
                setEmail={setEmail}
                password={password}
                setPassword={setPassword}
                emailError={fieldErrors.email}
                passwordError={fieldErrors.password}
                variant="editorial"
                passwordVisible={passwordsVisible}
                onTogglePassword={togglePasswords}
                isSignup
                inputClassName="py-3!"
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
                className="py-3!"
                variant="editorial"
                required
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting || isFormIncomplete}
              className="min-h-11  mt-2 w-full rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-pine disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Creating account…" : "Create account"}
            </Button>
          </form>
        )}

        <div className="mt-3 flex items-center justify-center gap-1 pt-2">
          <p className="text-sm text-primary/55">Already with Washvia?</p>
          <Button
            type="button"
            onClick={onSwitchMode}
            disabled={isSubmitting}
            className="text-sm text-primary underline underline-offset-4"
          >
            Log In
          </Button>
        </div>
      </section>
    </div>
  );
}
