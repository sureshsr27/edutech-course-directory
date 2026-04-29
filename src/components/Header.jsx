const Header = () => {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white p-8 md:p-12 shadow-xl mb-8">
      <p className="uppercase tracking-widest text-sm opacity-80 mb-2">
        Learn Smarter
      </p>

      <h1 className="text-4xl md:text-5xl font-bold leading-tight">
        Edutech Course Directory
      </h1>

      <p className="mt-4 text-white/90 max-w-2xl text-lg">
        Discover top-rated courses, expert instructors, and skill-building
        programs designed for modern careers.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4">
          <p className="text-2xl font-bold">50+</p>
          <p className="text-sm opacity-80">Courses</p>
        </div>

        <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4">
          <p className="text-2xl font-bold">20+</p>
          <p className="text-sm opacity-80">Experts</p>
        </div>

        <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4">
          <p className="text-2xl font-bold">10+</p>
          <p className="text-sm opacity-80">Categories</p>
        </div>

        <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4">
          <p className="text-2xl font-bold">4.8★</p>
          <p className="text-sm opacity-80">Avg Rating</p>
        </div>
      </div>
    </div>
  );
};

export default Header;