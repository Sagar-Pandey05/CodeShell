import Button from "../components/common/Button";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate("/verify-otp");
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <Link to="/"><Button className="relative bottom-52 right-2 hidden md:block" outline="secondary">Back</Button></Link>
        <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">

          {/* Left Section */}
          <div className="hidden md:flex flex-col justify-center bg-blue-600 text-white p-10">
            <h2 className="text-3xl font-bold mb-4">
              Start Learning Today 🚀
            </h2>
            <p className="text-sm">
              Join thousands of learners upgrading their skills.
            </p>
          </div>

          {/* Right Section */}
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-center md:text-left">
              Create your account
            </h2>

            <form className="space-y-4" onSubmit={handleRegister}>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border p-3 rounded-lg focus:outline-blue-600"
              />

              <input
                type="email"
                placeholder="Email address"
                className="w-full border p-3 rounded-lg focus:outline-blue-600"
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full border p-3 rounded-lg focus:outline-blue-600"
              />

              <Button type="submit" className="w-full">
                Register
              </Button>
            </form>

            <p className="text-sm text-center mt-4">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
