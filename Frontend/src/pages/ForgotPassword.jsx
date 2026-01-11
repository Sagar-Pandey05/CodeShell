import Button from "../components/common/Button";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
    const navigate = useNavigate();
    const SubmitHandler = (e) => {
        e.preventDefault();
        navigate("/verify-otp");
    }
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
            placeholder="Enter your email"
            className="w-full border p-3 rounded-lg focus:outline-blue-600"
          />

          <Button type="submit" className="w-full">
            Send OTP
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
