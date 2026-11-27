import React, { useState, useContext } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import API from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import BrandLogo from "../../components/BrandLogo";
import { ArrowLeftIcon, ArrowRightIcon } from "../../components/Icons";

export default function RoleAuth() {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "parent";

  const allowSignUp = role === "parent";
  const initialMode = allowSignUp ? searchParams.get("mode") || "login" : "login";

  const [isLogin, setIsLogin] = useState(initialMode === "login");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();
  const { loginUser } = useContext(AuthContext);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const roleConfig = {
    parent: {
      title: "Parent Portal",
      subtitle: "Families",
      pill: "bg-[#FFF1EC] text-[#D64B2C] border-[#F6CFC2]",
      dot: "bg-[#E86343]",
      btn: "bg-[#E86343] border-[#E86343] hover:bg-[#D64B2C]",
    },
    caretaker: {
      title: "Caretaker Workspace",
      subtitle: "Caretakers & NGOs",
      pill: "bg-[#EDF5FF] text-[#226EC7] border-[#C5DDFB]",
      dot: "bg-[#2E86DE]",
      btn: "bg-[#2E86DE] border-[#2E86DE] hover:bg-[#226EC7]",
    },
    admin: {
      title: "Admin Dashboard",
      subtitle: "Clinical & Operations",
      pill: "bg-[#F3EFFF] text-[#6948E8] border-[#D6CBFA]",
      dot: "bg-[#7A5AF8]",
      btn: "bg-[#7A5AF8] border-[#7A5AF8] hover:bg-[#6948E8]",
    },
  };

  const currentRole = roleConfig[role] || roleConfig.parent;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setLoading(true);

    try {
      if (!isLogin && allowSignUp) {
        await API.post("/auth/register", {
          full_name: fullName,
          email: email,
          password: password,
          role: role,
        });

        setIsLogin(true);
        setSuccessMessage("Account created successfully. Please sign in.");
        setPassword("");
        setShowPassword(false);
      } else {
        const response = await API.post("/auth/login", {
          email: email,
          password: password,
          role: role,
        });

        localStorage.setItem("token", response.data.token);
        if (loginUser) {
          loginUser(response.data.user, response.data.token);
        }

        navigate(`/?role=${role}`);
      }
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message || "Server error. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#1b3147] flex flex-col justify-between font-sans">
      <div className="h-1.5 w-full grid grid-cols-4">
        <div className="bg-[#E86343]" />
        <div className="bg-[#E89B1E]" />
        <div className="bg-[#1B998B]" />
        <div className="bg-[#2E86DE]" />
      </div>

      <div className="max-w-7xl w-full mx-auto px-6 pt-6 flex items-center justify-between">
        <Link to="/" className="hover:opacity-80 transition-opacity">
          <BrandLogo theme="light" size="sm" />
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs text-[#536373] hover:text-[#1b3147] transition-colors"
        >
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          <span>Back to Portal Selection</span>
        </Link>
      </div>

      <div className="max-w-md w-full mx-auto my-10 px-6">
        <div className="bg-white border border-[#e4ded3] rounded-md p-8 md:p-10 shadow-sm">
          <div className="pb-6 mb-6 border-b border-[#ece6dc]">
            <span className={`inline-flex items-center gap-2 text-xs px-2.5 py-0.5 rounded-full border mb-3 ${currentRole.pill}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${currentRole.dot}`} />
              {currentRole.subtitle}
            </span>
            <h1 className="text-2xl md:text-3xl font-normal tracking-[-0.025em] text-[#1b3147]">
              {currentRole.title}
            </h1>
            <p className="text-sm text-[#536373] mt-2 leading-relaxed">
              {allowSignUp && !isLogin
                ? "Create your account to get started."
                : "Sign in to access your workspace."}
            </p>
          </div>

          {successMessage && (
            <div className="mb-5 p-3 bg-[#ECF9F6] border border-[#BEE7DE] text-[#148275] text-xs rounded-md">
              {successMessage}
            </div>
          )}
          {errorMessage && (
            <div className="mb-5 p-3 bg-[#FFF1EC] border border-[#F6CFC2] text-[#D64B2C] text-xs rounded-md">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && allowSignUp && (
              <div>
                <label className="pt-label">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="John Doe"
                  className="pt-input"
                />
              </div>
            )}

            <div>
              <label className="pt-label">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={`${role}@nayidisha.org`}
                className="pt-input"
              />
            </div>

            <div>
              <label className="pt-label">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="pt-input"
              />

              <div className="mt-3 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="show-password"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                  className="w-3.5 h-3.5 rounded border-[#d6cfc4] text-[#1b998b] focus:ring-0 cursor-pointer"
                />
                <label
                  htmlFor="show-password"
                  className="text-xs text-[#536373] cursor-pointer select-none hover:text-[#1b3147] transition-colors"
                >
                  Show Password
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 mt-2 inline-flex items-center justify-center gap-2 text-sm font-normal rounded-md border text-white transition-colors cursor-pointer disabled:opacity-50 ${currentRole.btn}`}
            >
              <span>
                {loading
                  ? "Processing..."
                  : allowSignUp && !isLogin
                  ? "Create Account"
                  : "Sign In"}
              </span>
              {!loading && <ArrowRightIcon className="w-4 h-4" />}
            </button>
          </form>

          {allowSignUp && (
            <div className="mt-6 pt-5 border-t border-[#ece6dc] text-center text-xs text-[#536373]">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setSuccessMessage("");
                  setErrorMessage("");
                  setShowPassword(false);
                }}
                className="text-[#1b3147] underline underline-offset-4 hover:text-[#E86343] ml-1"
              >
                {isLogin ? "Sign Up" : "Sign In"}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl w-full mx-auto px-6 pb-8 text-center text-xs text-[#718090]">
        © {new Date().getFullYear()} Nayi Disha · Sama Foundation
      </div>
    </div>
  );
}
