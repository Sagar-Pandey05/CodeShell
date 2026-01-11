import { useParams } from "react-router-dom";
import Curriculum from "../components/courses/Curriculum";
import Instructor from "../components/courses/Instructor";
import Reviews from "../components/courses/Reviews";
import StickyCard from "../components/courses/StickyCard";

const CourseDetails = () => {
  const { id } = useParams();

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-14">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          
          {/* Left Content */}
          <div className="md:col-span-2 space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold">
              Full Stack Web Development Bootcamp
            </h1>

            <p className="text-blue-100">
              Learn MERN Stack with real-world projects, industry practices,
              and job-ready skills.
            </p>

            <div className="flex items-center gap-4 text-sm">
              <span>⭐ 4.8 (12,340 reviews)</span>
              <span>👨‍🎓 45,000+ learners</span>
            </div>

            <p className="text-sm">
              Created by <span className="font-semibold">Sagar Pandey</span>
            </p>
          </div>

          {/* Sticky Card */}
          <StickyCard />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
        
        {/* Left Sections */}
        <div className="md:col-span-2 space-y-10">
          
          {/* What you'll learn */}
          <section className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-semibold mb-4">
              What you’ll learn
            </h2>

            <ul className="grid sm:grid-cols-2 gap-3 text-sm">
              {[
                "Build MERN stack applications",
                "JWT authentication & security",
                "REST APIs with Node.js",
                "React with Tailwind CSS",
                "Deploy production apps",
                "Crack developer interviews"
              ].map((item, i) => (
                <li key={i} className="flex gap-2">
                  ✅ <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <Curriculum />
          <Instructor />
          <Reviews />
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
