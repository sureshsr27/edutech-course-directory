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
    <div className="grid md:grid-cols-4 gap-4 mb-6">
      <input
        type="text"
        placeholder="Search course..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="p-3 rounded-xl border bg-white"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="p-3 rounded-xl border bg-white"
      >
        {categories.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <select
        value={instructor}
        onChange={(e) => setInstructor(e.target.value)}
        className="p-3 rounded-xl border bg-white"
      >
        {instructors.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="p-3 rounded-xl border bg-white"
      >
        <option value="name">Sort by Name</option>
        <option value="rating">Sort by Rating</option>
      </select>
    </div>
  );
};

export default Filters;