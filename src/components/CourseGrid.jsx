import { useCourses } from "../context/CourseContext";
import CourseCard from "./CourseCard";

const CourseGrid = () => {
  const { paginatedCourses, filteredCourses } = useCourses();

  if (filteredCourses.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        No courses found.
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {paginatedCourses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
};

export default CourseGrid;