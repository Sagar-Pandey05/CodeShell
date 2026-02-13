import Button from "../common/Button";
import { Link } from "react-router-dom";
import WebMan from "../../assets/images/webman.png";
import { motion } from "framer-motion";

// Simple SVG Icons as components
const Icons = {
  Users: () => (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
      />
    </svg>
  ),
  Award: () => (
    <svg
      className="w-6 h-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
      />
    </svg>
  ),
  Star: () => (
    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  CheckCircle: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
  ),
  TrendingUp: () => (
    <svg
      className="w-4 h-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
      />
    </svg>
  ),
  Play: () => (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  ),
};

const HeroSection = () => {
  const trustIndicators = [
    { icon: "Users", value: "50,000+", label: "Active Learners" },
    { icon: "Award", value: "95%", label: "Success Rate" },
    { icon: "Star", value: "4.9/5", label: "Student Rating" },
  ];

  const features = [
    "Industry-recognized certificates",
    "Real-world projects included",
    "Lifetime access to materials",
  ];

  return (
    <section className="bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20 -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-20 -z-10"></div>

      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="md:ml-10"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Trust badge */}
            <motion.div
              className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-2 mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <div className="flex items-center text-blue-600">
                <Icons.Award />
              </div>
              <span className="text-sm font-medium text-blue-700">
                Trusted by 50,000+ professionals
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
            >
              Learn Skills That{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Matter Most
              </span>
            </motion.h1>

            <motion.p
              className="mt-6 text-lg text-gray-600 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
            >
              Learn from industry experts, work on real projects, and gain
              practical skills that companies actually hire for.
            </motion.p>

            {/* Feature checklist */}
            <motion.div
              className="mt-6 space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                >
                  <div className="text-green-500 flex-shrink-0">
                    <Icons.CheckCircle />
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
            >
              <Link to="/courses" className="group">
                <Button className="w-full sm:w-auto shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 flex items-center justify-center">
                  Explore Courses
                  <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">
                    <Icons.TrendingUp />
                  </span>
                </Button>
              </Link>
              <Link to="/demo" className="group">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto border-2 hover:bg-gray-50 flex items-center justify-center"
                >
                  <span className="mr-2">
                    <Icons.Play />
                  </span>
                  Watch Demo
                </Button>
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
            >
              {trustIndicators.map((item, index) => {
                const IconComponent = Icons[item.icon];
                return (
                  <motion.div
                    key={index}
                    className="text-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="flex justify-center mb-2 text-blue-600">
                      <IconComponent />
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {item.value}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {item.label}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Enhanced image section */}
          <motion.div
            className="relative hidden md:block"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
          >
            {/* Decorative floating cards */}
            <motion.div
              className="absolute -left-6 top-20 bg-white rounded-xl shadow-xl p-4 z-10"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              whileHover={{ scale: 1.05, rotate: -2 }}
            >
              <div className="flex items-center gap-3">
                <div className="bg-green-100 rounded-full p-2 text-green-600">
                  <Icons.CheckCircle />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    Certificate
                  </div>
                  <div className="text-xs text-gray-600">Upon completion</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -right-6 bottom-32 bg-white rounded-xl shadow-xl p-4 z-10"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
            >
              <div className="flex items-center gap-3">
                <div className="bg-yellow-100 rounded-full p-2 text-yellow-600">
                  <Icons.Star />
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-900">
                    4.9 Rating
                  </div>
                  <div className="text-xs text-gray-600">
                    From 12,000+ reviews
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Main image with enhanced styling */}
            <motion.div
              className="relative"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8, type: "spring" }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-2xl blur-2xl"></div>
              <img
                src={WebMan}
                alt="Professional learning environment"
                className="relative rounded-2xl w-full h-[80vh] object-cover shadow-2xl ring-1 ring-gray-200/50"
              />

              {/* Overlay gradient for better image integration */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/10 to-transparent rounded-2xl"></div>
            </motion.div>
          </motion.div>
        </div>

        {/* Company logos or partners section (optional) */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <p className="text-sm text-gray-500 mb-6 font-medium">
            TRUSTED BY EMPLOYEES FROM
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {/* Replace these with actual company logos */}
            <div className="text-2xl font-bold text-gray-400">Google</div>
            <div className="text-2xl font-bold text-gray-400">Microsoft</div>
            <div className="text-2xl font-bold text-gray-400">Amazon</div>
            <div className="text-2xl font-bold text-gray-400">Meta</div>
            <div className="text-2xl font-bold text-gray-400">Apple</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
