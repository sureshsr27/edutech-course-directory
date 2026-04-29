import React, { useMemo } from "react";
import { useCourses } from "../context/CourseContext";

const Pagination = () => {
   const { totalPages, page, setPage } = useCourses();

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-3 mt-10 flex-wrap">
      
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="px-5 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-md transition"
      >
        Prev
      </button>

      {Array.from({ length: totalPages }, (_, index) => {
        const current = index + 1;

        return (
          <button
            key={current}
            onClick={() => setPage(current)}
            className={`w-12 h-12 rounded-2xl font-semibold transition ${
              page === current
                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                : "bg-white border border-gray-200 hover:shadow-md"
            }`}
          >
            {current}
          </button>
        );
      })}

      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPages}
        className="px-5 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-md transition"
      >
        Next
      </button>

    </div>
  );
};

export default React.memo(Pagination);