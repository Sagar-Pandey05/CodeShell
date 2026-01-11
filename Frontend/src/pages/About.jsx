import { motion } from "framer-motion";
import myimage from "../assets/images/MyImage.png";

const About = () => {
  return (
    <div className="bg-gray-50">
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-blue-600 text-white py-20"
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-6">
            Empowering Learners for the Digital Future
          </h1>
          <p className="text-blue-100 max-w-3xl mx-auto text-lg">
            We are building a learning platform focused on practical skills,
            real-world projects, and career-ready education.
          </p>
        </div>
      </motion.section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-2 text-center">Our Mission</h2>
            <hr className="mb-3 w-1/2 mx-auto border-black" />
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              We believe quality education should be affordable and accessible
              to everyone. Our mission is to teach industry-relevant skills and
              help learners to start their careers with confidence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-2 text-center">Our Vision</h2>
            <hr className="mb-3 w-1/2 mx-auto border-black" />
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              Our vision is to become a trusted EdTech platform that bridges the
              gap between education and industry, helping learners build
              meaningful careers through skill-based learning.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-14">Why Choose Us</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Industry-Relevant",
              "Hands-On Projects",
              "Affordable Pricing",
              "Career-Focused Learning",
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-7 rounded-xl shadow bg-blue-500 text-white"
              >
                <h3 className="font-semibold text-lg">{item}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-14">
            How Our Learning Platform Works
          </h2>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              "Explore Courses",
              "Enroll at Low Cost",
              "Learn with Recorded Lectures",
              "Get Certified",
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
                className="bg-gray-100 shadow rounded-xl p-6 flex flex-col justify-center items-center"
              >
                <div className="text-3xl font-bold bg-blue-400 text-white rounded-full w-10 h-10 flex items-center justify-center  mb-3">
                  {i + 1}
                </div>
                <p className="font-medium">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <h3 className="text-4xl font-bold text-blue-600">100k+</h3>
            <p className="text-gray-600 mt-2">Learners</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-blue-600">50+</h3>
            <p className="text-gray-600 mt-2">Courses</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-blue-600">20+</h3>
            <p className="text-gray-600 mt-2">Mentors</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-blue-600">95%</h3>
            <p className="text-gray-600 mt-2">Success Rate</p>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-8">Meet the Founder</h2>

          <img
            src={myimage}
            alt="Founder"
            className="mx-auto w-48 h-48 md:w-40 md:h-40 object-cover shadow-lg mb-6"
          />

          <p className="text-gray-600 text-lg leading-relaxed">
          As a developer and educator, I started this platform to help students learn real-world skills in a simple, affordable, and practical way.
          </p>

          <p className="mt-4 font-semibold text-blue-600">— Sagar Pandey</p>
        </div>
      </section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-blue-600 text-white py-16"
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Start Your Learning Journey Today
          </h2>
          <p className="text-blue-100 mb-8">
            Learn practical skills, build projects, and grow your career with
            us.
          </p>
          <a
            href="/courses"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Explore Courses
          </a>
        </div>
      </motion.section>
    </div>
  );
};

export default About;
