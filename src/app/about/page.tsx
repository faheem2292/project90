const About = () => {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-3 gap-8">
        {[
          { title: "Our Mission", icon: "🌟", text: "Deliver high-quality modern websites that impress users." },
          { title: "Our Vision", icon: "🚀", text: "Lead the way in stylish, fast, and responsive design." },
          { title: "Our Values", icon: "💡", text: "Simplicity, elegance, and performance." }
        ].map((item, idx) => (
          <div key={idx} className="bg-purple-50 rounded-xl p-6 text-center shadow-lg hover:scale-105 transition transform">
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="text-gray-700">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
