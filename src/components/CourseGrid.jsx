import { useCourses } from "../context/CourseContext";
import CourseCard from "./CourseCard";

const CourseGrid = () => {
  const { paginatedCourses, filteredCourses } = useCourses();

 if (filteredCourses.length === 0) {
    return (
      <div className="rounded-3xl bg-white shadow-lg border border-gray-100 p-10 text-center">
        <div className="text-5xl mb-4">📚</div>

        <h3 className="text-2xl font-bold text-gray-800 mb-2">
          No Courses Found
        </h3>

        <p className="text-gray-500 max-w-md mx-auto">
          Try changing your search, category, or instructor filters to discover
          more courses.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {paginatedCourses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
};

export default CourseGrid;