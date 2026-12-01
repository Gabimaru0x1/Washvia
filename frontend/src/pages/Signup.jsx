import { useId, useState } from "react";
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
  // const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordsVisible, setPasswordsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  // const isPhoneValid = PHONE_PATTERN.test(phoneNumber);
  const isPasswordTooShort = password.length < MIN_PASSWORD_LENGTH;
  const passwordsMatch = password === confirmPassword;

  // const phoneError =
  //   phoneNumber.length > 0 && !isPhoneValid
  //     ? "Phone number must be exactly 11 digits."
  //     : "";

  const passwordError =
    password.length > 0 && isPasswordTooShort
      ? `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
      : "";

  const confirmPasswordError =
    confirmPassword.length > 0 && !passwordsMatch
      ? "Passwords do not match."
      : "";

  const firstNameError =
    firstName.length > 0 && firstName.trim() === ""
      ? "Enter your first name."
      : "";

  function togglePasswords() {
    setPasswordsVisible((visible) => !visible);
  }

  function handleFormChange(event) {
    if (Object.keys(fieldErrors).length > 0) {
      setFieldErrors(validateForm(event.currentTarget));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting || success) return;

    setError("");

    const nextFieldErrors = validateForm(event.currentTarget);
    setFieldErrors(nextFieldErrors);

    if (Object.keys(nextFieldErrors).length > 0) return;
    if (isPasswordTooShort || !passwordsMatch) return;

    setIsSubmitting(true);

    try {
      await signup({
        email,
        first_name: firstName.trim(),
        // phone_number: phoneNumber,
        password,
      });

      setPassword("");
      setConfirmPassword("");
      setSuccess("Account created. You can now log in.");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="relative flex max-h-[calc(100vh-3rem)] w-full max-w-lg flex-col overflow-y-auto rounded-[1.75rem] border border-primary/10 bg-cream px-6 py-10 text-primary shadow-2xl sm:px-10">
      <Button
        type="button"
        onClick={onClose}
        className="absolute right-5 top-5 gap-1 text-primary/55 transition-colors hover:text-primary"
      >
        <span className="text-xl" aria-hidden="true">×</span>
        <span className="font-detail text-[9px] uppercase tracking-[0.12em]">Close</span>
      </Button>

      <div className="mb-7 pr-14">
        <p className="font-detail text-[9px] uppercase tracking-[0.18em] text-primary/50">
          Join the Washvia routine
        </p>
        <h1 className="mt-4 font-display text-5xl font-medium leading-none">
          Make room in your day.
        </h1>
        <p className="mt-3 max-w-sm text-sm leading-6 text-primary/60">
          A few details to get your clothing care started.
        </p>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {success ? (
        <output
          role="status"
          className="mb-3 rounded-xl bg-[#dce4d8] px-4 py-3 text-sm text-primary"
        >
          {success}
        </output>
      ) : (
        <form
          noValidate
          onSubmit={handleSubmit}
          onChange={handleFormChange}
          className="w-full"
        >
          <div className="mb-7 space-y-3">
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
              variant="editorial"
              required
            />

            <AuthFields
              email={email}
              setEmail={setEmail}
              password={password}
              setPassword={setPassword}
              emailError={fieldErrors.email}
              passwordError={fieldErrors.password || passwordError}
              variant="editorial"
              passwordVisible={passwordsVisible}
              onTogglePassword={togglePasswords}
              isSignup
            />

            {/* <InputField
              id={`${id}-phone`}
              htmlFor={`${id}-phone`}
              name="phone_number"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              value={phoneNumber}
              onChange={(event) => setPhoneNumber(event.target.value)}
              placeholder="Phone number"
              icon={FiPhone}
              error={fieldErrors.phone_number || phoneError}
              required
            /> */}

            <InputField
              id={`${id}-confirm-password`}
              htmlFor={`${id}-confirm-password`}
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Confirm password"
              error={fieldErrors.confirmPassword || confirmPasswordError}
              passwordVisible={passwordsVisible}
              showPasswordToggle={false}
              variant="editorial"
              required
            />
          </div>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary px-4 py-3 text-cream transition-colors hover:bg-pine"
          >
            {isSubmitting ? "Creating account…" : "Create account"}
          </Button>
        </form>
      )}

      <div className="mt-6 flex items-center justify-center gap-1">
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
  );
}
