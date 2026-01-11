import { Link } from "react-router-dom";
import Button from "../common/Button";

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition">
      {/* Course Image */}
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-60 object-cover"
      />

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-semibold mb-2">{course.title}</h3>

        <p className="text-gray-600 text-sm mb-3">{course.description}</p>

        <div className="flex items-center justify-between">
          <span className="font-bold text-blue-600">₹{course.price}</span>

          <Link
            to={`/courses/${course.id}`}
            className="inline-block mt-4 text-blue-600 font-medium border border-blue-600 px-4 py-2 rounded hover:bg-blue-600 hover:text-white transition duration-300"
          >
            View Details →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
