const Contact = () => {
  return (
    <section className="py-20 bg-gray-900 text-white px-4">
      <div className="max-w-md mx-auto bg-white rounded-xl p-8 text-gray-800 shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-purple-600 text-center">Get in Touch</h2>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="px-4 py-2 border rounded-md focus:outline-purple-500 focus:ring-1 focus:ring-purple-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="px-4 py-2 border rounded-md focus:outline-purple-500 focus:ring-1 focus:ring-purple-500"
          />
          <textarea
            placeholder="Your Message"
            className="px-4 py-2 border rounded-md focus:outline-purple-500 focus:ring-1 focus:ring-purple-500"
          ></textarea>
          <button className="px-6 py-3 bg-purple-600 text-white rounded-md hover:bg-purple-500 transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
