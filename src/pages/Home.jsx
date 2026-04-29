import Header from "../components/Header";
import Filters from "../components/Filters";
import Loader from "../components/Loader";
import CourseGrid from "../components/CourseGrid";
import Pagination from "../components/Pagination";
import { useCourses } from "../context/CourseContext";

const Home = () => {
  const { loading, error } = useCourses();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        <Header />

        <Filters />

        {loading && <Loader />}

        {error && (
          <div className="rounded-3xl bg-red-50 border border-red-200 text-red-600 p-6 text-center shadow-sm">
            Failed to load courses. Please try again.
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