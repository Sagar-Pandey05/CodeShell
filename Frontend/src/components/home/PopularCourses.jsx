import { motion } from "framer-motion";
import CourseCard from "../courses/CourseCard";
// import mern from '../../assets/images/mern.png';
// import java from '../../assets/images/java.png';
// import python from '../../assets/images/PYTHON.png';

// Using Unsplash for course images - replace with your own if needed
const courseImages = {
  mern: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=600&q=80", // JavaScript/Web dev
  java: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80", // Code on screen
  python: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600&q=80", // Python coding
};

// Custom Icons
const Icons = {
  Students: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Star: () => (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  Award: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
    </svg>
  ),
  TrendingUp: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Fire: () => (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2c1.5 3.5 3.5 5.5 6 6-2 2.5-2 5-2 7 0 2.76 2.24 5 5 5-5.52 0-10-4.48-10-10 0-2 1-4 3-5.5C9 4.5 8 2 8 2c4 0 6 2 6 2-2-1-2-2-2-2z"/>
    </svg>
  )
};

const popularCourses = [
  {
    id: "1",
    title: "Full Stack Web Development",
    description: "Master MERN stack with real-world projects and build production-ready applications",
    price: 1499,
    originalPrice: 2999,
    image: courseImages.mern,
    rating: 4.8,
    students: "12,450",
    duration: "16 weeks",
    level: "Beginner to Advanced",
    badge: "Most Popular",
    features: ["Live Projects", "Job Assistance", "Certification"]
  },
  {
    id: "2",
    title: "Java + DSA Mastery",
    description: "Crack technical interviews with strong fundamentals in Data Structures and Algorithms",
    price: 999,
    originalPrice: 1999,
    image: courseImages.java,
    rating: 4.9,
    students: "8,720",
    duration: "12 weeks",
    level: "Intermediate",
    badge: "Interview Ready",
    features: ["150+ Problems", "Mock Interviews", "Placement Support"]
  },
  {
    id: "3",
    title: "Python Full Stack Development",
    description: "Learn Python with Django/Flask and build scalable web applications from scratch",
    price: 1499,
    originalPrice: 2999,
    image: courseImages.python,
    rating: 4.7,
    students: "10,200",
    duration: "14 weeks",
    level: "Beginner Friendly",
    badge: "Trending",
    features: ["API Development", "Database Design", "Deployment"]
  },
];

const PopularCourses = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-20 -z-10"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-20 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-block mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold inline-flex items-center gap-2">
              <Icons.Fire />
              Trending Now
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Most{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Popular Courses
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of students already learning these high-demand skills
          </p>
        </motion.div>

        {/* Enhanced Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <motion.div
                className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-gray-200 hover:border-blue-500 transition-all duration-300 h-full flex flex-col group"
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden h-48">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  
                  {/* Badge */}
                  {course.badge && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      {course.badge}
                    </div>
                  )}

                  {/* Discount Badge */}
                  {course.originalPrice && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
                    </div>
                  )}

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  {/* Level Badge */}
                  <div className="inline-flex items-center gap-2 text-xs text-blue-600 font-semibold mb-3 w-fit">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                    {course.level}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {course.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4 flex-1">
                    {course.description}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <div className="text-yellow-500">
                        <Icons.Star />
                      </div>
                      <span className="font-semibold text-gray-900">{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icons.Students />
                      <span>{course.students}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icons.Clock />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {course.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Divider */}
                  <hr className="border-gray-200 mb-4" />

                  {/* Price & CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-gray-900">₹{course.price}</span>
                        {course.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">₹{course.originalPrice}</span>
                        )}
                      </div>
                      <span className="text-xs text-gray-500">One-time payment</span>
                    </div>
                    
                    <motion.button
                      className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2 group/btn"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Enroll Now
                      <span className="group-hover/btn:translate-x-1 transition-transform">
                        <Icons.TrendingUp />
                      </span>
                    </motion.button>
                  </div>
                </div>

                {/* Bottom accent */}
                <div className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-blue-200">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Icons.Award />
              <h3 className="text-xl font-bold text-gray-900">
                Want to explore all courses?
              </h3>
            </div>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              We have 20+ courses covering Web Development, Data Science, Mobile Development, DevOps, and more!
            </p>
            <motion.button
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Courses
              <Icons.TrendingUp />
            </motion.button>
          </div>
        </motion.div>

        {/* Trust Indicator */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <p className="text-gray-500 text-sm mb-4">Trusted by students from</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
            <div className="text-xl font-bold text-gray-400">IIT</div>
            <div className="text-xl font-bold text-gray-400">NIT</div>
            <div className="text-xl font-bold text-gray-400">BITS</div>
            <div className="text-xl font-bold text-gray-400">VIT</div>
            <div className="text-xl font-bold text-gray-400">DTU</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularCourses;