
import { useState } from "react";
import { registerUser } from "../firebase/auth";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = async () => {
    setError("");

    if (username.trim().length < 3) {
      return setError("Username must be at least 3 characters");
    }

    try {
      const user = await registerUser(email, password, username);

      alert("Verification email sent!");

      setTimeout(async () => {
        await user.reload();

        if (!user.emailVerified) {
          await user.delete();
          alert("User deleted (not verified)");
        }
      }, 5 * 60 * 1000);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f5f5] px-4 py-8 sm:px-6">

      {/* Signup Card */}
      <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-lg w-full max-w-[350px] text-center">

        {/* Heading */}
        <h2 className="text-xl sm:text-2xl font-semibold mb-2">
          Create Account
        </h2>

        <p className="text-xs sm:text-sm text-gray-500 mb-5 sm:mb-6">
          Signup to get started
        </p>

        {/* Error Message */}
        {error && (
          <p className="text-red-500 text-xs sm:text-sm mb-3 break-words">
            {error}
          </p>
        )}

        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          className="w-full p-2.5 sm:p-3 mb-3 text-sm sm:text-base border rounded-lg outline-none focus:border-orange-500 transition"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2.5 sm:p-3 mb-3 text-sm sm:text-base border rounded-lg outline-none focus:border-orange-500 transition"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2.5 sm:p-3 mb-4 text-sm sm:text-base border rounded-lg outline-none focus:border-orange-500 transition"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Signup Button */}
        <button
          onClick={handleSignup}
          className="w-full bg-orange-500 text-white py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-medium hover:bg-orange-600 transition"
        >
          Signup
        </button>

        {/* Login Link */}
        <p className="text-xs sm:text-sm mt-4 text-gray-600">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/LoginPage")}
            className="text-orange-500 cursor-pointer font-medium hover:text-orange-600 transition"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}

export default Signup;
