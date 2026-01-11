import CourseCard from "../courses/CourseCard";
import mern from '../../assets/images/mern.png';
import java from '../../assets/images/java.png';
import python from '../../assets/images/PYTHON.png';
const popularCourses = [
  {
    id: "1",
    title: "Full Stack Web Development",
    description: "Master MERN stack with projects",
    price: 1499,
    image: mern,
  },
  {
    id: "2",
    title: "Java + DSA",
    description: "Crack interviews with strong fundamentals",
    price: 999,
    image: java,
  },
  {
    id: "3",
    title: "Python Full Stack Web Development",
    description: "Learn Python with web frameworks from scratch",
    price: 1499,
    image: python,
  },
];

const PopularCourses = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">
          Popular Courses
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {popularCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCourses;
