import { useState } from "react";
import Button from "../components/common/Button";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/api";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await loginUser({email, password});

      console.log("Login Success:", response.data);

      // 🔐 Save token (example)
      localStorage.setItem("token", response.data.token);

      // optional: save user
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // Redirect after login
      navigate("/dashboard"); // or "/dashboard"

    } catch (err) {
      console.error(err.response?.data || err.message);
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <Link to="/"><Button className="relative bottom-52 hidden md:block" outline="secondary">Back</Button></Link>
        <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">

          {/* Left Section */}
          <div className="hidden md:flex flex-col justify-center bg-blue-600 text-white p-10">
            <h2 className="text-3xl font-bold mb-4">
              Welcome Back!
            </h2>
            <p className="text-sm">
              Login to continue learning and upgrade your skills.
            </p>
          </div>

          {/* Right Section */}
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-center md:text-left">
              Login to your account
            </h2>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full border p-3 rounded-lg focus:outline-blue-600"
              />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full border p-3 rounded-lg focus:outline-blue-600"
              />

              <div className="text-right">
                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </Button>
            </form>

            <p className="text-sm text-center mt-4">
              Don’t have an account?{" "}
              <Link to="/register" className="text-blue-600">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
