import Button from "../common/Button";
import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <section className="py-20 bg-blue-600 text-white text-center">
      <h2 className="text-3xl font-bold mb-4">
        Ready to Start Your Learning Journey?
      </h2>
      <p className="mb-8 text-sm">
        Join thousands of learners building their future today.
      </p>
      <Link to="/register">
        <Button variant="outline" className="bg-white text-blue-600 hover:bg-gray-100 hover:text-blue-700 hover:scale-125">
          Get Started
        </Button>
      </Link>
    </section>
  );
};

export default CallToAction;
