import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import { useParams, Link } from "react-router-dom";

function TaskDetails() {

  const { tasks } = useContext(TaskContext);
  const { id } = useParams();

  const task = tasks.find(
    task => task.id === Number(id)
  );

  if (!task) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Task not found</h1>

        <Link to="/tasks" className="mt-4 inline-block text-violet-600">
          Back to Tasks
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl rounded-xl border bg-white p-8">

      <h1 className="text-2xl font-bold text-gray-800">
        Task Details
      </h1>

      <div className="mt-8 space-y-5">

        <div>
          <p className="text-sm text-gray-500">Task Name</p>
          <h2 className="mt-1 text-lg font-semibold">
            {task.title}
          </h2>
        </div>

        <div>
          <p className="text-sm text-gray-500">Due Date</p>
          <p className="mt-1">{task.date}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Status</p>

          <span className={
            task.completed
              ? "text-green-600"
              : "text-orange-500"
          }>
            {task.completed ? "Completed" : "Pending"}
          </span>
        </div>

      </div>

      <Link
        to="/tasks"
        className="mt-8 inline-block rounded-lg bg-violet-600 px-5 py-3 text-white"
      >
        Back to Tasks
      </Link>

    </div>
  );
}

export default TaskDetails;