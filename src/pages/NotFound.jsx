function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center">

      <h1 className="text-7xl font-bold text-violet-600">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-semibold text-gray-800">
        Page Not Found
      </h2>

      <p className="mt-2 text-gray-500">
        The page you are looking for doesn't exist.
      </p>

    </div>
  );
}

export default NotFound;