import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function Dashboard() {

  const { tasks } = useContext(TaskContext);

  const total = tasks.length;

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const remaining = total - completed;

  const progress = total === 0
    ? 0
    : (completed / total) * 100;

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="mt-2 text-gray-500">
          Track your daily productivity.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="rounded-xl border bg-white p-6">
          <p className="text-sm text-gray-500">Total Tasks</p>
          <h2 className="mt-3 text-3xl font-bold">{total}</h2>
        </div>

        <div className="rounded-xl border bg-white p-6">
          <p className="text-sm text-gray-500">Completed</p>
          <h2 className="mt-3 text-3xl font-bold text-green-600">
            {completed}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-6">
          <p className="text-sm text-gray-500">Remaining</p>
          <h2 className="mt-3 text-3xl font-bold text-orange-500">
            {remaining}
          </h2>
        </div>

      </div>

      <div className="rounded-xl border bg-white p-6">

        <div className="mb-4 flex justify-between">
          <h2 className="font-semibold text-gray-800">
            Overall Progress
          </h2>

          <span className="font-semibold text-violet-600">
            {progress.toFixed(1)}%
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-gray-100">

          <div
            className="h-full rounded-full bg-violet-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />

        </div>

        <p className="mt-3 text-sm text-gray-500">
          {completed} out of {total} tasks completed.
        </p>

      </div>

    </div>
  );
}

export default Dashboard;