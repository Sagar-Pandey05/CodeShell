import Button from "../components/common/Button";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { verifyOtp } from "../api/api";


const ChangePasswordOtpVerification = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [otp, setOtp] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      setError("OTP must be 6 digits");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await verifyOtp(email, otp);

      console.log("OTP Verified:", response.data);

      // Navigate to reset password and pass email + otp
      navigate("/reset-password", {
        state: { email },
      });

    } catch (err) {
      console.error(err.response?.data || err.message);
      setError(
        err.response?.data?.message || "Invalid or expired OTP"
      );
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg text-center">

        <h2 className="text-2xl font-bold mb-2">
          OTP Verification
        </h2>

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
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Verifying..." : "Verify OTP"}
          </Button>
        </form>

        <p className="text-sm text-gray-500 mt-4">
          Didn’t receive OTP?{" "}
          <span className="text-blue-600 cursor-pointer">
            Resend
          </span>
        </p>
      </div>
    </div>
  );
};

export default ChangePasswordOtpVerification;
