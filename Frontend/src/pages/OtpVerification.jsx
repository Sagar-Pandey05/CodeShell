import Button from "../components/common/Button";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { verifyOtp, registerUser } from "../api/api";

const OtpVerification = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const location = useLocation();
  const { name, email, password, mobile } = location.state || {};

  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!email || !password || !name) {
      alert("Invalid flow. Please register again.");
      navigate("/register");
      return;
    }

    if (otp.length !== 6) {
      setError("OTP must be 6 digits");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // Verify OTP
      await verifyOtp(email, otp);

      // Register user ONLY after OTP success
      const registerResponse = await registerUser({
        name,
        email,
        password,
        phone_number:mobile,
      });

      console.log("User Registered:", registerResponse.data);

      // Redirect
      navigate("/login"); // or dashboard
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError(err.response?.data?.message || "OTP or registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg text-center">
        <h2 className="text-2xl font-bold mb-2">OTP Verification</h2>

        <p className="text-sm text-gray-600 mb-6">
          Enter the 6-digit OTP sent to your email
        </p>

        <form onSubmit={handleVerify} className="space-y-5">
          <input
            type="text"
            maxLength="6"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full text-center tracking-widest text-xl border p-3 rounded-lg focus:outline-blue-600"
          />
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Verifying..." : "Verify OTP"}
          </Button>
        </form>

        <p className="text-sm text-gray-500 mt-4">
          Didn’t receive OTP?{" "}
          <span className="text-blue-600 cursor-pointer">Resend</span>
        </p>
      </div>
    </div>
  );
};

export default OtpVerification;
