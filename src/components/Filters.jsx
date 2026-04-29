import { useCourses } from "../context/CourseContext";

const Filters = () => {
  const {
    search,
    setSearch,
    category,
    setCategory,
    instructor,
    setInstructor,
    sortBy,
    setSortBy,
    categories,
    instructors
  } = useCourses();

   return (
    <div className="sticky top-4 z-20 mb-8">
      <div className="backdrop-blur-xl bg-white/80 border border-white/60 shadow-xl rounded-3xl p-4 md:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition"
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            value={instructor}
            onChange={(e) => setInstructor(e.target.value)}
            className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition"
          >
            {instructors.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 transition"
          >
            <option value="name">Sort by Name</option>
            <option value="rating">Sort by Rating</option>
          </select>

        </div>
      </div>
    </div>
  );

};

export default Filters;