import React, { useMemo } from "react";
import { useCourses } from "../context/CourseContext";

const Pagination = () => {
  const { totalPages, page, setPage } = useCourses();

  const buttons = useMemo(() =>
    Array.from({ length: totalPages }, (_, index) => (
      <button
        key={index}
        onClick={() => setPage(index + 1)}
        className={`px-4 py-2 rounded-xl border ${
          page === index + 1
            ? "bg-black text-white"
            : "bg-white text-black"
        }`}
      >
        {index + 1}
      </button>
    )), [totalPages, page, setPage]
  );

  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center gap-2 mt-8 flex-wrap">
      {buttons}
    </div>
  );
};

export default React.memo(Pagination);