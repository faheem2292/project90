const Home = () => {
  return (
    <section className="relative">
      <div className="relative h-screen bg-gradient-to-r from-purple-600 to-purple-400 overflow-hidden">
        <div className="absolute inset-0">
          <svg
            className="absolute bottom-0 w-full h-40 md:h-60"
            viewBox="0 0 1440 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
          </svg>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between h-full max-w-6xl mx-auto px-8">
         
          <div className="text-white md:w-1/2">
            <h1 className="text-5xl font-bold mb-4">Next-Level Websites</h1>
            <p className="mb-6 text-lg">
              Fresh, modern, and stylish designs using Next.js 15 + Tailwind CSS.
            </p>
            <div className="flex gap-4">
              <a href="/about" className="px-6 py-3 bg-white text-purple-600 rounded-md hover:bg-gray-100 transition">About Us</a>
              <a href="/contact" className="px-6 py-3 border border-white rounded-md hover:bg-white hover:text-purple-600 transition">Contact</a>
            </div>
          </div>

        
          <div className="md:w-1/2 mt-10 md:mt-0 relative">
            <img
              src="kala.avif"
              alt="Hero"
              className="rounded-xl shadow-2xl transform hover:scale-105 transition"
            />
          </div>
        </div>
      </div>

     
      <div className="max-w-6xl mx-auto py-20 px-8 grid md:grid-cols-3 gap-8">
        <div className="bg-gradient-to-r from-purple-400 to-purple-200 p-6 rounded-xl shadow-lg hover:scale-105 transition transform text-white">
          <h3 className="text-xl font-bold mb-2">Fast & Efficient</h3>
          <p>Optimized performance and modern development practices.</p>
        </div>
        <div className="bg-gradient-to-r from-pink-400 to-pink-200 p-6 rounded-xl shadow-lg hover:scale-105 transition transform text-white">
          <h3 className="text-xl font-bold mb-2">Responsive Design</h3>
          <p>Looks amazing on any device — desktop, tablet, or mobile.</p>
        </div>
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-200 p-6 rounded-xl shadow-lg hover:scale-105 transition transform text-white">
          <h3 className="text-xl font-bold mb-2">Easy Maintenance</h3>
          <p>Clean structure for hassle-free updates and improvements.</p>
        </div>
      </div>
    </section>
  );
};

export default Home;
