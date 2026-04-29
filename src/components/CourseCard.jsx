const CourseCard = ({ course }) => {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      
      <div className="h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 text-xs font-semibold">
            {course.category}
          </span>

          <span className="inline-flex rounded-full bg-amber-50 text-amber-700 px-3 py-1 text-sm font-semibold">
            ★ {course.rating}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold text-gray-800 leading-snug group-hover:text-indigo-600 transition">
          {course.name}
        </h3>

        <div className="mt-4 space-y-2 text-sm text-gray-600">
          <p>
            <span className="font-medium text-gray-800">Instructor:</span>{" "}
            {course.instructor}
          </p>

          <p>
            <span className="font-medium text-gray-800">Duration:</span>{" "}
            {course.duration}
          </p>
        </div>

        <button className="mt-6 w-full rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 font-semibold hover:opacity-90 active:scale-[0.98] transition">
          Enroll Now
        </button>
      </div>
    </div>
  );
};

export default CourseCard;