import { motion } from "framer-motion";

const Newsletter = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="bg-white shadow-lg p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10"
        >

          {/* Left Content */}
          <div className="max-w-xl">
            <h3 className="text-3xl font-bold text-slate-800">
              Stay Updated with CodeShell
            </h3>
            <p className="mt-3 text-slate-600">
              Get notified about new affordable courses, recorded lectures,
              certificates, and career guidance. No spam. Unsubscribe anytime.
            </p>

            {/* Trust Badges */}
            <div className="flex gap-6 mt-6 text-sm text-slate-500">
              <span>✔ Weekly Updates</span>
              <span>✔ No Spam</span>
              <span>✔ Free Resources</span>
            </div>
          </div>

          {/* Right Form */}
          <form className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="px-5 py-3 w-full sm:w-72 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Subscribe
            </button>
          </form>

        </motion.div>

      </div>
    </section>
  );
};

export default Newsletter;
