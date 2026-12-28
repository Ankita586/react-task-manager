
function Dashboard({ tasks }) {

  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;//mathematical formulae

  const progress = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

  return (
    <section id="dashboard" className="mb-10">

      <h2 className="text-2xl font-bold text-slate-800">
        Dashboard
      </h2>

      <p className="text-slate-500 mt-2 mb-6">
        Welcome back! Let's organize your day.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

        <div className="bg-white p-5 rounded-xl border">
          <p className="text-slate-500">Total Tasks</p>
          <h3 className="text-3xl font-bold mt-2">
            {totalTasks}
          </h3>
        </div>

        <div className="bg-white p-5 rounded-xl border">
          <p className="text-slate-500">Completed</p>
          <h3 className="text-3xl font-bold text-green-600 mt-2">
            {completedTasks}
          </h3>
        </div>

        <div className="bg-white p-5 rounded-xl border">
          <p className="text-slate-500">Pending</p>
          <h3 className="text-3xl font-bold text-orange-500 mt-2">
            {pendingTasks}
          </h3>
        </div>

      </div>

      <div className="mt-6 bg-white p-5 rounded-xl border">

        <div className="flex justify-between mb-3">
          <span className="font-medium">Overall Progress</span>
          <span className="font-semibold">{progress}%</span>
        </div>

        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

      </div>

    </section>
  );
}

export default Dashboard;
