import Button from "../common/Button";
import { Link } from "react-router-dom";
import WebMan from '../../assets/images/webman.png';
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <motion.div
          className="md:ml-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1
            className="text-4xl md:text-5xl font-bold leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Learn Skills That <span className="text-blue-600">Matter Most</span>
          </motion.h1>
          <motion.p
            className="mt-6 text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            Learn from industry experts, work on real projects, and gain practical skills that companies actually hire for.
          </motion.p>
          <motion.div
            className="mt-8 flex gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <Link to="/courses">
              <Button>Explore Courses</Button>
            </Link>
            <Link to="/register">
              <Button variant="outline">Get Started</Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="hidden md:block ml-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
        >
          <motion.img
            src={WebMan}
            alt="Learning"
            className="rounded-xl w-[37vw] h-[90vh] "
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8, type: "spring" }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
