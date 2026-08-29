import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FiMail, FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import AuthLayout from "../../components/auth/AuthLayout";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import {
  login,
  selectAuthLoading,
  selectAuthError,
} from "../../Redux/slices/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  // Set by ProtectedRoute / useRequireAuth when a guest is bounced here.
  const from = location.state?.from;
  const redirectTo = from ? `${from.pathname}${from.search ?? ""}` : "/";
  const isLoading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      navigate(redirectTo, { replace: true });
    }
  }

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Please enter your details to access your account."
    >
      <form className="flex flex-col gap-md" onSubmit={handleSubmit}>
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
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-label-sm uppercase text-on-surface-variant"
            >
              Password
            </label>
            <a href="#" className="text-label-sm text-primary hover:underline">
              Forgot password?
            </a>
          </div>
          <Input
            id="password"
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
            required
          />
        </div>

        <label className="flex items-center gap-sm text-body-md text-on-surface-variant">
          <input
            type="checkbox"
            className="h-5 w-5 rounded border-outline-variant text-primary"
          />
          Keep me logged in
        </label>

        {error && <p className="text-label-sm text-error">{error}</p>}

        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign In"}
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
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          state={location.state}
          className="font-bold text-primary hover:underline"
        >
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
