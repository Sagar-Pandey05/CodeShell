import Button from "../components/common/Button";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { forgotPassword } from "../api/api";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();
  const SubmitHandler = async (e) => {
    e.preventDefault();

    if (!email) {
      setError("Email is required");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await forgotPassword(email);

      console.log("OTP Sent:", response.data);

      setSuccess("OTP sent successfully!");

      // Optional: Pass email to OTP screen
      navigate("/otpverification", { state: { email } });

    } catch (err) {
      console.error(err.response?.data || err.message);
      setError(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg">

        <h2 className="text-2xl font-bold mb-2 text-center">
          Forgot Password?
        </h2>

        <p className="text-sm text-gray-600 text-center mb-6">
          Enter your registered email and we’ll send you a OTP to reset your password.
        </p>

        <form className="space-y-4" onSubmit={SubmitHandler}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full border p-3 rounded-lg focus:outline-blue-600"
          />
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          {success && <p className="text-green-600 text-sm text-center">{success}</p>}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Sending..." : "Send OTP"}
          </Button>
        </form>

        <p className="text-sm text-center mt-4">
          Remember your password?{" "}
          <Link to="/login" className="text-blue-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
