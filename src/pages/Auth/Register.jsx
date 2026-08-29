import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiUser, FiMail, FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import AuthLayout from "../../components/auth/AuthLayout";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import {
  register,
  selectAuthLoading,
  selectAuthError,
} from "../../Redux/slices/authSlice";

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  // Carried over from /login when a guest was bounced out of a gated action.
  const from = location.state?.from;
  const redirectTo = from ? `${from.pathname}${from.search ?? ""}` : "/";
  const isLoading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [confirmError, setConfirmError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (password !== confirmPassword) {
      setConfirmError("Passwords do not match");
      return;
    }
    setConfirmError("");

    const result = await dispatch(register({ name, email, password }));
    if (register.fulfilled.match(result)) {
      navigate(redirectTo, { replace: true });
    }
  }

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join our premium shopping network today."
    >
      <form className="flex flex-col gap-md" onSubmit={handleSubmit}>
        <Input
          id="name"
          label="Full name"
          type="text"
          placeholder="John Doe"
          value={name}
          onChange={(event) => setName(event.target.value)}
          rightIcon={<FiUser />}
          required
        />

        <Input
          id="email"
          label="Email address"
          type="email"
          placeholder="name@company.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          rightIcon={<FiMail />}
          required
        />

        <div className="flex flex-col gap-xs">
          <Input
            id="password"
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="text-outline-variant hover:text-on-surface-variant"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            }
            minLength={8}
            required
          />
          <p className="text-label-sm text-on-surface-variant">
            Must be at least 8 characters.
          </p>
        </div>

        <div className="flex flex-col gap-xs">
          <Input
            id="confirm-password"
            label="Confirm password"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="••••••••"
            value={confirmPassword}
            onChange={(event) => {
              setConfirmPassword(event.target.value);
              if (confirmError) setConfirmError("");
            }}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowConfirmPassword((value) => !value)}
                className="text-outline-variant hover:text-on-surface-variant"
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            }
            required
          />
          {confirmError && (
            <p className="text-label-sm text-error">{confirmError}</p>
          )}
        </div>

        {error && <p className="text-label-sm text-error">{error}</p>}

        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Creating account..." : "Sign Up"}
        </Button>

        <div className="relative py-md text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-outline-variant" />
          </div>
          <span className="relative bg-white px-md text-label-sm uppercase text-on-surface-variant">
            Or continue with
          </span>
        </div>

        <button
          type="button"
          className="flex items-center justify-center gap-sm rounded-lg border border-outline-variant bg-white py-3 text-label-sm hover:bg-surface-container-low"
        >
          <FcGoogle className="h-5 w-5" />
          Google
        </button>
      </form>

      <p className="mt-xl text-center text-body-md text-on-surface-variant">
        Already have an account?{" "}
        <Link
          to="/login"
          state={location.state}
          className="font-bold text-primary hover:underline"
        >
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Register;
