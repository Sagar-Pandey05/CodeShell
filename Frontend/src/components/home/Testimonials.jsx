const testimonials = [
  {
    name: "Aman Sharma",
    feedback: "I started with basic knowledge, but the projects and mentor guidance really helped me gain confidence. This platform played a big role in helping me get my first developer job.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Neha Singh",
    feedback: "What I liked most was the practical approach. The mentors explain concepts in a very simple way, and the hands-on projects actually make you industry-ready.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Aman Sharma",
    feedback: "I started with basic knowledge, but the projects and mentor guidance really helped me gain confidence. This platform played a big role in helping me get my first developer job.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Neha Singh",
    feedback: "What I liked most was the practical approach. The mentors explain concepts in a very simple way, and the hands-on projects actually make you industry-ready.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-10">
          What Our Students Say
        </h2>
        <div className="flex gap-8 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-blue-400 scrollbar-track-blue-100 no-scrollbar">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="flex flex-col items-center min-w-[280px] max-w-xs flex-shrink-0 p-6 border rounded-xl shadow-md bg-blue-700 scale-100 hover:scale-105 transition-transform duration-300"
            >
              <img
                src={t.image}
                alt={t.name}
                className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-white shadow-lg"
              />
              <h4 className="font-semibold text-white text-lg mb-2">{t.name}</h4>
              <hr className="w-12 border-blue-300 mb-4" />
              <p className="text-gray-200 text-sm">“{t.feedback}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
