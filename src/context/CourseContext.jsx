import { createContext, useContext, useEffect, useMemo, useState } from "react";
import data from "../data/courses.json";

const CourseContext = createContext();

export const useCourses = () => useContext(CourseContext);

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [instructor, setInstructor] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  const [page, setPage] = useState(1);
  const perPage = 6;

  useEffect(() => {
    const timer = setTimeout(() => {
      setCourses(data);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredCourses = useMemo(() => {
    let result = [...courses];

    if (search) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      result = result.filter((item) => item.category === category);
    }

    if (instructor !== "All") {
      result = result.filter((item) => item.instructor === instructor);
    }

    if (sortBy === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [courses, search, category, instructor, sortBy]);

  const totalPages = Math.ceil(filteredCourses.length / perPage);

  const paginatedCourses = filteredCourses.slice(
    (page - 1) * perPage,
    page * perPage
  );

  useEffect(() => {
    setPage(1);
  }, [search, category, instructor, sortBy]);

  const categories = ["All", ...new Set(courses.map((c) => c.category))];
  const instructors = ["All", ...new Set(courses.map((c) => c.instructor))];

  return (
    <CourseContext.Provider
      value={{
        loading,
        error,
        search,
        setSearch,
        category,
        setCategory,
        instructor,
        setInstructor,
        sortBy,
        setSortBy,
        page,
        setPage,
        totalPages,
        categories,
        instructors,
        paginatedCourses,
        filteredCourses
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};