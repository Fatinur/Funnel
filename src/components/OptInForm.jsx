const OptInForm = () => {
  return (
    <section className="bg-white rounded-2xl shadow-2xl max-w-3xl mx-auto mt-16 px-8 py-12 text-center border border-gray-200">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
        Ready for Your 6-Week Transformation?
      </h2>
      <p className="text-lg text-gray-700 mb-8">
        Pop your details below and get instant access to full program details and bonuses.
      </p>
      <form className="flex flex-col md:flex-row justify-center items-center gap-4">
        <input
          type="text"
          placeholder="First Name"
          className="px-4 py-3 border border-gray-300 rounded-lg w-full md:w-auto focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
        />
        <input
          type="text"
          placeholder="Last Name"
          className="px-4 py-3 border border-gray-300 rounded-lg w-full md:w-auto focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
        />
        <input
          type="email"
          placeholder="Email Address"
          className="px-4 py-3 border border-gray-300 rounded-lg w-full md:w-auto focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
        />
        <button
          type="button"
          className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold rounded-lg shadow-md transition transform hover:scale-105"
        >
          Send Me Full Details
        </button>
      </form>
      <p className="mt-6 text-sm text-gray-500">
        🔒 We respect your privacy. No spam ever.
      </p>
    </section>
  );
};

export default OptInForm;