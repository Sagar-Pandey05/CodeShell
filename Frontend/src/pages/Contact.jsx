import { motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const { name, email, mobile, subject, message } = formData;
  
    if (!name || !email || !mobile || !subject || !message) {
      toast.error("Please fill all fields");
      return;
    }
  
    const data = {
      access_key: import.meta.env.VITE_WEB3FORMS_KEY,
      name,
      email,
      mobile,
      subject,
      message,
    };
  
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
  
      const result = await response.json();
  
      if (result.success) {
        toast.success("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          mobile: "",
          subject: "",
          message: "",
        });
      } else {
        toast.error("Something went wrong. Try again.");
      }
    } catch (error) {
      toast.error("Network error. Please try later.", {error});
    }
  };
  
  return (
    <div className="bg-gray-50 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-blue-600 text-white py-16"
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Get in Touch With Us
          </h1>
          <p className="text-blue-100 max-w-3xl mx-auto">
          Not sure which course to choose or need pricing details? Reach out to us — we’re happy to help.
          </p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-xl shadow p-8"
        >
          <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded-lg outline-none focus:border-blue-600"
            />
            <input
              type="email"
              placeholder="Your Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded-lg outline-none focus:border-blue-600"
            />
            <input
              type="tel"
              placeholder="Your Mobile"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded-lg outline-none focus:border-blue-600"
            />
            <input
              type="text"
              placeholder="Subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded-lg outline-none focus:border-blue-600"
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              name="message"
              className="w-full border px-4 py-3 rounded-lg outline-none focus:border-blue-600"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold mb-3">Contact Information</h3>
            <p className="text-gray-600 mb-2">📍 Gorakhpur, Uttar Pradesh, India</p>
            <p className="text-gray-600 mb-2">📧 codeshell15@gmail.com</p>
            <p className="text-gray-600">📞 +91 83181 73033</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold mb-3">Working Hours</h3>
            <p className="text-gray-600 mb-1">Monday – Friday: 9:00 AM – 7:00 PM</p>
            <p className="text-gray-600">Saturday: 10:00 AM – 4:00 PM</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
            <div className="flex gap-4 mt-2">
              <a href="#" className="text-blue-600 font-medium hover:underline">LinkedIn</a>
              <a href="#" className="text-blue-600 font-medium hover:underline">Instagram</a>
              <a href="#" className="text-blue-600 font-medium hover:underline">YouTube</a>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-white py-12"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <h3 className="text-3xl font-bold text-blue-600">24x7</h3>
            <p className="text-gray-600 mt-1">Support</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-blue-600">100+</h3>
            <p className="text-gray-600 mt-1">Learners Helped</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-blue-600">95%</h3>
            <p className="text-gray-600 mt-1">Satisfaction Rate</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-blue-600">10+</h3>
            <p className="text-gray-600 mt-1">Support Experts</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Contact;
