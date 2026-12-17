const Dashboard=()=> {
    return (
        <div className="max-w-6xl mx-auto px-6 py-10">

            {/* Welcome Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">
                    Dashboard
                </h1>

                <p className="text-gray-500 mt-2">
                    Welcome back! Here's your productivity overview.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <p className="text-gray-500">Total Tasks</p>
                    <h2 className="text-3xl font-bold mt-2">12</h2>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <p className="text-gray-500">Completed</p>
                    <h2 className="text-3xl font-bold text-green-600 mt-2">8</h2>
                </div>

                <div className="bg-white p-6 rounded-xl border border-gray-200">
                    <p className="text-gray-500">Pending</p>
                    <h2 className="text-3xl font-bold text-blue-600 mt-2">4</h2>
                </div>

            </div>

            {/* Progress Section */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 mt-8">

                <h2 className="text-lg font-semibold text-gray-800">
                    Overall Progress
                </h2>

                <div className="flex justify-between mt-4 mb-2">
                    <span className="text-sm text-gray-500">
                        Tasks completed
                    </span>

                    <span className="text-sm font-semibold text-blue-600">
                        67%
                    </span>
                </div>

                <div className="w-full bg-gray-100 rounded-full h-3">
                    <div className="bg-blue-600 h-3 rounded-full w-2/3"></div>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;