import { useState } from "react";
import CustomAuthInput from "../../components/auth/CustomAuthInput";
import CustomFromHeader from "../../components/auth/CustomFromHeader";
import CustomAuthButton from "../../components/auth/CustomAuthButton";
import { Link } from "react-router-dom";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validateInputs = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const newErrors = validateInputs();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Login attempted with:", { email, password });
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm px-8 py-10 bg-white rounded-2xl shadow-lg"
      >
        <CustomFromHeader
          head={"Welcome Back"}
          body={"Sign in to your account to continue"}
        />

        <div className="space-y-5">
          <div>
            <CustomAuthInput
              type={"email"}
              text={"email"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={"you@example.com"}
              error={errors.email}
            />
          </div>

          <div>
            <CustomAuthInput
              text={"password"}
              type={"password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={"••••••••"}
              error={errors.email}
            />
          </div>
        </div>
        <CustomAuthButton text={"Sign In"} />

        <p className="text-center text-gray-600 text-sm mt-6">
          Don't have an account?{" "}
          <Link
            to={"/signup"}
            className="text-blue-600 hover:underline cursor-pointer"
          >
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}
