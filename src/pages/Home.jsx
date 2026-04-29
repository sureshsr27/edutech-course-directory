import Header from "../components/Header";
import Filters from "../components/Filters";
import Loader from "../components/Loader";
import CourseGrid from "../components/CourseGrid";
import Pagination from "../components/Pagination";
import { useCourses } from "../context/CourseContext";

const Home = () => {
  const { loading, error } = useCourses();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <Header />
        <Filters />

        {loading && <Loader />}

        {error && (
          <div className="text-red-500 text-center py-10">
            Failed to load courses.
          </div>
        )}

        {!loading && !error && (
          <>
            <CourseGrid />
            <Pagination />
          </>
        )}
      </div>
    </div>
  );
};

export default Home;