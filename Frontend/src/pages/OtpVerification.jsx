import Button from "../components/common/Button";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const OtpVerification = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const handleVerify = (e) => {
    e.preventDefault();

    // UI-only logic (backend will verify later)
    if (otp.length === 6) {
      navigate("/reset-password"); // or "/"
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

          <Button type="submit" className="w-full">
            Verify OTP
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

export default OtpVerification;
