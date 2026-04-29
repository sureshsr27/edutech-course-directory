import { createContext, useContext, useEffect, useMemo, useState } from "react";
import data from "../data/courses.json";

const CourseContext = createContext();

export const useCourses = () => useContext(CourseContext);

export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error] = useState("");

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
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

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(handler);
  }, [search]);

  const filteredCourses = useMemo(() => {
    let result = [...courses];

    if (debouncedSearch) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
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
  }, [courses, debouncedSearch, category, instructor, sortBy]);

  const totalPages = useMemo(() => Math.ceil(filteredCourses.length / perPage), [filteredCourses.length]);

  const paginatedCourses = useMemo(() => filteredCourses.slice(
    (page - 1) * perPage,
    page * perPage
  ), [filteredCourses, page]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, instructor, sortBy]);

  const categories = useMemo(() => ["All", ...new Set(courses.map((c) => c.category))], [courses]);
  const instructors = useMemo(() => ["All", ...new Set(courses.map((c) => c.instructor))], [courses]);

  const value = useMemo(() => ({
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
  }), [loading, error, search, category, instructor, sortBy, page, totalPages, categories, instructors, paginatedCourses, filteredCourses]);

  return (
    <CourseContext.Provider value={value}>
      {children}
    </CourseContext.Provider>
  );
};