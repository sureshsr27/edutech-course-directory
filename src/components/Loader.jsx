const Loader = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-3xl bg-white border border-gray-100 shadow-md animate-pulse"
        >
          <div className="h-2 bg-gray-200" />

          <div className="p-6">
            <div className="flex justify-between mb-4">
              <div className="h-8 w-24 rounded-full bg-gray-200" />
              <div className="h-8 w-16 rounded-full bg-gray-200" />
            </div>

            <div className="h-6 w-3/4 rounded bg-gray-200 mb-4" />
            <div className="h-4 w-full rounded bg-gray-200 mb-2" />
            <div className="h-4 w-2/3 rounded bg-gray-200 mb-2" />
            <div className="h-4 w-1/2 rounded bg-gray-200 mb-6" />

            <div className="h-12 w-full rounded-2xl bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Loader;