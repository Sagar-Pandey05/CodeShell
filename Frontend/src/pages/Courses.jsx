import { useState } from "react";
import CourseCard from "../components/courses/CourseCard";
import mern from "../assets/images/mern.png";
import java from "../assets/images/java.png";
import python from "../assets/images/PYTHON.png";

const allCourses = [
  {
    id: "1",
    title: "Full Stack Web Development",
    description: "Master MERN stack with real-world projects",
    category: "Web Development",
    level: "Beginner to Advanced",
    duration: "6 Months",
    price: 1499,
    rating: 4.8,
    learners: "45k+",
    image: mern,
  },
  {
    id: "2",
    title: "Java + DSA",
    description: "Strong fundamentals for interview preparation",
    category: "Programming",
    level: "Intermediate",
    duration: "4 Months",
    price: 999,
    rating: 4.7,
    learners: "30k+",
    image: java,
  },
  {
    id: "3",
    title: "Python Full Stack Development",
    description: "Backend + frontend using Python frameworks",
    category: "Web Development",
    level: "Beginner",
    duration: "5 Months",
    price: 1499,
    rating: 4.9,
    learners: "20k+",
    image: python,
  },
];

const Courses = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredCourses = allCourses.filter((course) => {
    const matchSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchCategory =
      category === "All" || course.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Explore Our Courses
          </h1>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Learn industry-relevant skills with structured courses, projects,
            and certificates
          </p>

          <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-96 px-4 py-3 rounded-lg text-black outline-none"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-4 py-3 rounded-lg text-black outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Web Development">Web Development</option>
              <option value="Programming">Programming</option>
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <p className="text-center text-gray-600 mt-10">
            No courses found
          </p>
        )}
      </div>

      <div className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <h3 className="text-3xl font-bold text-blue-600">5+</h3>
            <p className="text-gray-600 mt-1">Industry Courses</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-blue-600">100+</h3>
            <p className="text-gray-600 mt-1">Learners</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-blue-600">10+</h3>
            <p className="text-gray-600 mt-1">Mentors</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-blue-600">95%</h3>
            <p className="text-gray-600 mt-1">Completion Rate</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Courses;
