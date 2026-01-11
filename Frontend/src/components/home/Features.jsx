const features = [
  {
    title: "Learn from Industry Mentors 🚀",
    description: "Get guidance from professionals who are actively working in the industry and know what skills companies actually expect from freshers and beginners.",
  },
  {
    title: "Real-World, Hands-on Projects 🛠️",
    description: "Don’t just watch tutorials. Build practical projects that help you apply what you learn and create a strong portfolio for jobs and internships.",
  },
  {
    title: "Career-Focused Learning Paths 🎯",
    description: "Our courses are designed with job roles in mind, covering only the skills that are currently in demand so you can become job-ready faster.",
  },
  {
    title: "Get Certified for Your Skills 📜",
    description: "You will receive industry-recognized certificates upon course completion to showcase your skills to potential employers.",
  },
  {
    title: "Learn at Your Own Pace ⏱️",
    description: "Access recorded lectures anytime and learn according to your schedule, without pressure or fixed class timings."
  },
  {
    title: "Interview & Career Guidance 🎤",
    description: "Receive support with resume building, interview preparation, and job search strategies to help you land your dream job."
  }
  
];

const Features = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">
          Why Choose Us?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 border rounded-xl text-center hover:shadow-lg transition bg-blue-600"
            >
              <h3 className="text-xl font-semibold mb-3 text-white">
                {feature.title}
              </h3>
              <hr className="mb-2"/>
              <p className="text-gray-200 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
