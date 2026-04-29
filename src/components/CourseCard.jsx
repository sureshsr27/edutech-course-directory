const CourseCard = ({ course }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 border hover:shadow-lg transition">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">
        {course.name}
      </h2>

      <p className="text-sm text-gray-600 mb-1">
        Instructor: {course.instructor}
      </p>

      <p className="text-sm text-gray-600 mb-1">
        Duration: {course.duration}
      </p>

      <p className="text-sm text-gray-600 mb-1">
        Category: {course.category}
      </p>

      <p className="font-medium text-yellow-600 mt-3">
        ⭐ {course.rating}
      </p>
    </div>
  );
};

export default CourseCard;