const steps = [
  {
    step: "01",
    title: "Explore Courses",
    desc: "Browse job-focused online courses built to teach in-demand skills.",
  },
  {
    step: "02",
    title: "Enroll at Low Cost",
    desc: "Join your chosen course at a low, student-friendly cost.",
  },
  {
    step: "03",
    title: "Access Dashboard",
    desc: "Unlock your dashboard with recorded lectures and study material.",
  },
  {
    step: "04",
    title: "Start Learning",
    desc: "Follow structured lessons and learn at your own pace.",
  },
  {
    step: "05",
    title: "Get Certified",
    desc: "Complete the course and receive a resume-ready certificate",
  },
];

const LearningJourney = () => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-800">
            Your Learning Journey with CodeShell
          </h2>
          <p className="mt-3 text-slate-600">
            A simple, affordable and structured way to learn skills and get certified
          </p>
        </div>

        {/* Roadmap */}
        <div className="mt-14 grid gap-8 md:grid-cols-5">
          {steps.map((item) => (
            <div
              key={item.step}
              className="bg-blue-100 rounded-xl shadow-sm p-6 text-center hover:shadow-md transition"
            >
              <div className="w-12 h-12 mx-auto flex items-center justify-center rounded-full bg-red-100 text-blue-600 font-bold">
                {item.step}
              </div>
              <h3 className="mt-4 font-semibold text-lg text-slate-800">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearningJourney;
